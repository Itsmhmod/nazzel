import { AppError } from '@nazzel/domain/errors.js';
import type {
  IMediaInfo,
  IDownloadRequest,
  IDownloadProgress,
  IDownloadResult,
} from '@nazzel/domain/types.js';
import type { IMediaEngine } from '../../application/interfaces/IMediaEngine.js';
import type { IProcessRunner } from '../../application/interfaces/IProcessRunner.js';
import { YtDlpOutputParser } from './YtDlpOutputParser.js';
import * as path from 'path';
import * as os from 'os';
import * as fsp from 'fs/promises';

function normalizeClipTime(raw?: string): { formatted: string; seconds: number } | null {
  if (!raw) {
    return null;
  }
  // Convert Arabic-Indic digits (٠-٩) to ASCII (0-9)
  const ascii = raw
    .trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  if (!ascii) {
    return null;
  }
  if (/^\d+(?:\.\d+)?$/.test(ascii)) {
    const sec = Math.max(0, Math.floor(Number(ascii)));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const formatted =
      h > 0
        ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
        : `${m}:${String(s).padStart(2, '0')}`;
    return { formatted, seconds: sec };
  }
  const m = ascii.match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/);
  if (!m) {
    return null;
  }
  const parts =
    m[3] !== undefined
      ? [Number(m[1]), Number(m[2]), Number(m[3])]
      : [0, Number(m[1]), Number(m[2])];
  const sec = parts[0]! * 3600 + parts[1]! * 60 + parts[2]!;
  const formatted =
    parts[0]! > 0
      ? `${parts[0]}:${String(parts[1]).padStart(2, '0')}:${String(parts[2]).padStart(2, '0')}`
      : `${parts[1]}:${String(parts[2]).padStart(2, '0')}`;
  return { formatted, seconds: sec };
}

type BinResolver = string | null | (() => Promise<string | null>);

export class YtDlpEngine implements IMediaEngine {
  private parser = new YtDlpOutputParser();

  constructor(
    private readonly runner: IProcessRunner,
    private readonly ytdlpBin: BinResolver,
    private readonly ffprobeRunner?: import('../../application/interfaces/IFfprobeRunner.js').IFfprobeRunner,
    private readonly jsRuntimeBin: BinResolver = null,
    private readonly ffmpegBin: BinResolver = null,
  ) {}

  private async resolveBin(resolver: BinResolver): Promise<string | null> {
    if (typeof resolver === 'function') {
      return resolver();
    }
    return resolver;
  }

  private async getJsRuntimeArgs(): Promise<string[]> {
    const jsRuntimeBin = await this.resolveBin(this.jsRuntimeBin);
    if (jsRuntimeBin) {
      // If we have an explicitly resolved runtime (Deno or Node), pass it.
      // yt-dlp expects 'deno:path' or 'node:path'.
      const name = jsRuntimeBin.toLowerCase().includes('node') ? 'node' : 'deno';
      return ['--js-runtimes', `${name}:${jsRuntimeBin}`];
    }

    // Otherwise, return empty to let yt-dlp fall back to its default system PATH search.
    return [];
  }

  async analyze(url: string, signal?: AbortSignal): Promise<IMediaInfo> {
    const ytdlpBin = await this.resolveBin(this.ytdlpBin);
    if (!ytdlpBin || ytdlpBin.trim() === '' || ytdlpBin === '.') {
      throw new AppError(
        'DEPENDENCY_MISSING',
        'yt-dlp executable path is missing or invalid. Run `nazzel doctor` to repair.',
      );
    }

    const isPlaylistUrl = /[?&]list=|\/playlist\b|\/sets\/|\/album\//i.test(url);
    const jsRuntimeArgs = await this.getJsRuntimeArgs();
    const cacheDir = path.join(os.tmpdir(), 'nazzel-ytdlp-cache');
    const processArgs: any = {
      bin: ytdlpBin,
      args: isPlaylistUrl
        ? [
            '--flat-playlist',
            '--dump-single-json',
            '--no-warnings',
            '--no-update',
            '--cache-dir',
            cacheDir,
            ...jsRuntimeArgs,
            '--',
            url,
          ]
        : [
            '--dump-json',
            '--no-playlist',
            '--no-warnings',
            '--no-update',
            '--cache-dir',
            cacheDir,
            ...jsRuntimeArgs,
            '--',
            url,
          ],
      timeoutMs: isPlaylistUrl ? 90000 : 60000,
    };
    if (signal !== undefined) {
      processArgs.signal = signal;
    }

    const result = await this.runner.run(processArgs);

    if (result.exitCode !== 0) {
      throw AppError.from('EXTRACTOR_FAILURE', new Error(result.stderr || 'Analyze failed'), {
        url,
        exitCode: result.exitCode,
      });
    }

    return this.parser.parseMediaInfo(result.stdout.trim(), url);
  }

  async *download(
    request: IDownloadRequest,
    downloadId: string,
    signal?: AbortSignal,
  ): AsyncGenerator<IDownloadProgress, IDownloadResult, unknown> {
    const formatArg =
      request.formatId || (request.audioOnly ? 'bestaudio' : 'bestvideo+bestaudio/best');
    const safePrefix = request.filenamePrefix
      ? request.filenamePrefix.replace(/[<>:"/\\|?*\x00-\x1f]/g, '')
      : '';
    const parsedStart = normalizeClipTime(request.clipStart);
    const parsedEnd = normalizeClipTime(request.clipEnd);
    const hasClip = Boolean(parsedStart || parsedEnd);
    const clipStartStr = parsedStart ? parsedStart.formatted : '0:00';
    const clipEndStr = parsedEnd ? parsedEnd.formatted : 'inf';
    const clipStartSec = parsedStart ? parsedStart.seconds : 0;
    const clipEndSec = parsedEnd ? parsedEnd.seconds : null;
    const expectedClipSec =
      clipEndSec !== null && clipEndSec > clipStartSec ? clipEndSec - clipStartSec : null;

    const clipTag = hasClip
      ? ` [clip ${clipStartStr.replace(/:/g, '-')}_${clipEndStr.replace(/:/g, '-')}]`
      : '';
    const templateName = `${safePrefix}%(title).110B [%(id)s]${clipTag}.%(ext)s`;
    const outputTemplate = request.outputDir
      ? path.join(request.outputDir, templateName)
      : templateName;

    const jsRuntimeArgs = await this.getJsRuntimeArgs();
    const ffmpegBin = await this.resolveBin(this.ffmpegBin);
    const ytdlpBin = await this.resolveBin(this.ytdlpBin);
    const cacheDir = path.join(os.tmpdir(), 'nazzel-ytdlp-cache');

    const args = [
      '--no-playlist',
      '--no-update',
      '--cache-dir',
      cacheDir,
      hasClip ? '--force-overwrites' : '--continue',
      '--no-quiet',
      '--newline',
      '--progress',
      '--progress-delta',
      '0.25',
      '--concurrent-fragments',
      '4',
      '--progress-template',
      'download:NAZZEL_PROGRESS|%(progress._percent_str)s|%(progress._speed_str)s|%(progress.eta)s|%(progress.downloaded_bytes)s|%(progress.total_bytes)s|%(progress.total_bytes_estimate)s|%(progress.fragment_index)s|%(progress.fragment_count)s|%(info.filepath)s',
      '--progress-template',
      'postprocess:NAZZEL_POST|%(progress.postprocessor)s|%(progress.status)s',
      '--print',
      'after_move:NAZZEL_FILEPATH|%(filepath)s',
      '--print-json',
      '-f',
      formatArg,
      '-o',
      outputTemplate,
      ...jsRuntimeArgs,
    ];

    if (ffmpegBin) {
      args.push('--ffmpeg-location', ffmpegBin);
    }

    if (request.audioOnly) {
      args.push('--extract-audio');
      if (request.audioFormat) {
        args.push('--audio-format', request.audioFormat);
      }
    } else if (request.containerFormat) {
      args.push('--merge-output-format', request.containerFormat);
    }

    const subLangs =
      request.subtitleLangs && /^[a-zA-Z0-9,.*_-]+$/.test(request.subtitleLangs.trim())
        ? request.subtitleLangs.trim()
        : 'en.*,ar.*';

    if (request.embedSubtitles || request.saveSubtitlesFile) {
      args.push('--write-subs', '--write-auto-subs', '--sub-langs', subLangs);
      if (request.embedSubtitles) {
        args.push('--embed-subs');
      }
      if (request.saveSubtitlesFile) {
        args.push('--sub-format', 'srt', '--convert-subs', 'srt');
      }
    }

    if (request.rateLimit && /^\d+(?:\.\d+)?[KMG]$/i.test(request.rateLimit.trim())) {
      args.push('--limit-rate', request.rateLimit.trim());
    }

    if (request.proxy && /^(https?|socks[45]h?):\/\/\S+$/i.test(request.proxy.trim())) {
      args.push('--proxy', request.proxy.trim());
    }

    if (request.embedMetadata) {
      args.push('--embed-thumbnail', '--add-metadata');
    }

    if (request.sponsorBlock) {
      args.push('--sponsorblock-remove', 'sponsor,selfpromo');
    }

    if (request.splitChapters) {
      args.push('--split-chapters');
    }

    if (hasClip) {
      args.push(
        '--download-sections',
        `*${clipStartStr}-${clipEndStr}`,
        '--force-keyframes-at-cuts',
      );
    }

    if (request.cookiesFromBrowser) {
      args.push('--cookies-from-browser', request.cookiesFromBrowser);
    }

    args.push('--', request.url);

    if (!ytdlpBin || ytdlpBin.trim() === '' || ytdlpBin === '.') {
      throw new AppError(
        'DEPENDENCY_MISSING',
        'yt-dlp executable path is missing or invalid. Run `nazzel doctor` to repair.',
      );
    }

    const processArgs: any = {
      bin: ytdlpBin,
      args,
    };
    if (signal !== undefined) {
      processArgs.signal = signal;
    }

    const processStream = this.runner.spawn(processArgs);

    let finalMetadata: any = null;
    let finalMovedFilePath: string | null = null;

    for await (const line of processStream) {
      if (!line.trim()) {
        continue;
      }

      const movedPath = this.parser.parseFinalFilePath(line);
      if (movedPath) {
        finalMovedFilePath = movedPath;
        continue;
      }

      const progress = this.parser.parseProgressLine(line, downloadId, expectedClipSec);
      if (progress) {
        yield progress;
        continue;
      }

      const finalMeta = this.parser.parseFinalMetadata(line);
      if (finalMeta) {
        finalMetadata = finalMeta;
      }
    }

    if (!finalMetadata && !finalMovedFilePath) {
      throw AppError.from('PROCESS_CRASH', new Error('No final metadata returned from yt-dlp'), {
        url: request.url,
      });
    }

    let verified = false;
    const requestedPath =
      Array.isArray(finalMetadata?.requested_downloads) &&
      finalMetadata.requested_downloads[0]?.filepath
        ? String(finalMetadata.requested_downloads[0].filepath)
        : null;
    const filePath = finalMovedFilePath || requestedPath || finalMetadata?._filename || 'unknown';
    let actualFileSize = finalMetadata?.filesize || finalMetadata?.filesize_approx || 0;

    if (filePath !== 'unknown') {
      const statInfo = await fsp.stat(filePath).catch(() => null);
      if (statInfo && statInfo.isFile()) {
        actualFileSize = statInfo.size;
      }
    }

    if (this.ffprobeRunner && filePath !== 'unknown') {
      try {
        // Yield verification phase event
        yield {
          downloadId,
          percent: 100,
          speed: null,
          eta: null,
          downloaded: actualFileSize,
          total: actualFileSize,
          phase: 'verifying',
        };

        let probe = await this.ffprobeRunner.probe(filePath, signal);

        // Guaranteed Clip Trim Fallback: if a site ignored --download-sections and delivered
        // the full video anyway, perform an exact local FFmpeg trim so the user ALWAYS gets the clip.
        if (
          hasClip &&
          expectedClipSec &&
          ffmpegBin &&
          probe.duration &&
          probe.duration > expectedClipSec + 4
        ) {
          yield {
            downloadId,
            percent: 96,
            speed: null,
            eta: null,
            downloaded: actualFileSize,
            total: actualFileSize,
            phase: 'converting',
          };
          const ext = path.extname(filePath) || '.mp4';
          const tmpTrimmed = filePath.slice(0, -ext.length) + `.nazzel_trim${ext}`;
          const ffArgs = ['-y', '-ss', String(clipStartSec)];
          if (clipEndSec !== null && clipEndSec > clipStartSec) {
            ffArgs.push('-to', String(clipEndSec));
          }
          ffArgs.push('-i', filePath);
          if (request.audioOnly) {
            ffArgs.push('-vn', '-c:a', 'copy', tmpTrimmed);
          } else {
            ffArgs.push(
              '-c:v',
              'libx264',
              '-preset',
              'veryfast',
              '-crf',
              '20',
              '-c:a',
              'aac',
              '-movflags',
              '+faststart',
              tmpTrimmed,
            );
          }
          const trimRes = await this.runner.run({
            bin: ffmpegBin,
            args: ffArgs,
            ...(signal ? { signal } : {}),
            timeoutMs: 300_000,
          });
          if (trimRes.exitCode === 0) {
            await fsp.rename(tmpTrimmed, filePath).catch(async () => {
              await fsp.copyFile(tmpTrimmed, filePath);
              await fsp.unlink(tmpTrimmed).catch(() => {});
            });
            const newStat = await fsp.stat(filePath).catch(() => null);
            if (newStat && newStat.isFile()) {
              actualFileSize = newStat.size;
            }
            probe = await this.ffprobeRunner.probe(filePath, signal);
          } else {
            await fsp.unlink(tmpTrimmed).catch(() => {});
          }
        }

        verified = !!probe.formatName;
        if (finalMetadata) {
          finalMetadata.duration = probe.duration || finalMetadata.duration;
        }
      } catch {
        verified = false;
      }
    } else if (actualFileSize > 0) {
      verified = true;
    }

    return {
      downloadId,
      filePath,
      fileSize: actualFileSize,
      duration: finalMetadata?.duration || null,
      verified,
      completedAt: new Date().toISOString(),
    };
  }
}
