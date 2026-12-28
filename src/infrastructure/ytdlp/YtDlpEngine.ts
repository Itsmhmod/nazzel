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
import * as fsp from 'fs/promises';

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
    const processArgs: any = {
      bin: ytdlpBin,
      args: isPlaylistUrl
        ? [
            '--flat-playlist',
            '--dump-single-json',
            '--no-warnings',
            '--no-update',
            '--no-cache-dir',
            ...jsRuntimeArgs,
            '--',
            url,
          ]
        : [
            '--dump-json',
            '--no-playlist',
            '--no-warnings',
            '--no-update',
            '--no-cache-dir',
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
    const templateName = `${safePrefix}%(title).120B [%(id)s].%(ext)s`;
    const outputTemplate = request.outputDir
      ? path.join(request.outputDir, templateName)
      : templateName;

    const jsRuntimeArgs = await this.getJsRuntimeArgs();
    const ffmpegBin = await this.resolveBin(this.ffmpegBin);
    const ytdlpBin = await this.resolveBin(this.ytdlpBin);

    const args = [
      '--no-playlist',
      '--no-update',
      '--no-cache-dir',
      '--continue',
      '--newline',
      '--progress',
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

    if (request.clipStart || request.clipEnd) {
      const timeRegex = /^\d{1,2}:\d{2}(?::\d{2})?$/;
      const start =
        request.clipStart && timeRegex.test(request.clipStart.trim())
          ? request.clipStart.trim()
          : '0:00';
      const end =
        request.clipEnd && timeRegex.test(request.clipEnd.trim()) ? request.clipEnd.trim() : 'inf';
      args.push('--download-sections', `*${start}-${end}`, '--force-keyframes-at-cuts');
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

      const progress = this.parser.parseProgressLine(line, downloadId);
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

        const probe = await this.ffprobeRunner.probe(filePath, signal);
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
