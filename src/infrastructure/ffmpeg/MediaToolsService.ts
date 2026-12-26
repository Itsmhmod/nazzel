import * as path from 'path';
import * as fsp from 'fs/promises';
import { AppError } from '@nazzel/domain/errors.js';
import type { IDependencyManager } from '@nazzel/application/interfaces/IDependencyManager.js';
import type { IProcessRunner } from '@nazzel/application/interfaces/IProcessRunner.js';

export type MediaToolOperation =
  | 'to-mp3'
  | 'to-mp4'
  | 'compress'
  | 'target-size'
  | 'to-gif'
  | 'mute'
  | 'speed-1.5x'
  | 'speed-2x';

export interface MediaToolRequest {
  inputPath: string;
  operation: MediaToolOperation;
  startTime?: string | undefined;
  endTime?: string | undefined;
  targetSizeMb?: number | undefined;
}

export interface MediaToolResult {
  outputPath: string;
  fileSize: number;
}

const TIME_RE = /^\d{1,2}:\d{2}(?::\d{2})?$/;

export class MediaToolsService {
  constructor(
    private readonly runner: IProcessRunner,
    private readonly depManager: IDependencyManager,
  ) {}

  async run(req: MediaToolRequest): Promise<MediaToolResult> {
    if (!req.inputPath || req.inputPath.includes('\0')) {
      throw new AppError('FS_PATH_INVALID', 'Invalid input file path');
    }

    const resolvedInput = path.resolve(req.inputPath);
    const inputStats = await fsp.stat(resolvedInput).catch(() => null);
    if (!inputStats || !inputStats.isFile()) {
      throw new AppError('FS_PATH_INVALID', `Input file not found: ${resolvedInput}`);
    }

    const ffmpegBin = await this.depManager.getBinaryPath('ffmpeg');
    const parsed = path.parse(resolvedInput);

    let ext = '.mp4';
    let suffix = '_converted';
    const encodeArgs: string[] = [];

    switch (req.operation) {
      case 'to-mp3':
        ext = '.mp3';
        suffix = '_audio';
        encodeArgs.push('-vn', '-codec:a', 'libmp3lame', '-qscale:a', '2');
        break;
      case 'to-mp4':
        ext = '.mp4';
        suffix = '_mp4';
        encodeArgs.push('-c:v', 'libx264', '-preset', 'fast', '-crf', '22', '-c:a', 'aac');
        break;
      case 'compress':
        ext = '.mp4';
        suffix = '_compressed';
        encodeArgs.push(
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-crf',
          '28',
          '-vf',
          "scale='min(1280,iw)':-2",
          '-c:a',
          'aac',
          '-b:a',
          '128k',
        );
        break;
      case 'target-size': {
        ext = '.mp4';
        const targetMb = Math.max(1, Math.min(2000, Number(req.targetSizeMb) || 10));
        suffix = `_${Math.round(targetMb)}mb`;
        const durationSec = await this.probeDurationSeconds(resolvedInput);
        const audioKbps = targetMb <= 10 ? 64 : 96;
        const totalKbps = (targetMb * 8192 * 0.92) / Math.max(1, durationSec);
        const videoKbps = Math.max(100, Math.floor(totalKbps - audioKbps));
        encodeArgs.push(
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-b:v',
          `${videoKbps}k`,
          '-maxrate',
          `${videoKbps}k`,
          '-bufsize',
          `${videoKbps * 2}k`,
          '-vf',
          "scale='min(1280,iw)':-2",
          '-c:a',
          'aac',
          '-b:a',
          `${audioKbps}k`,
        );
        break;
      }
      case 'to-gif':
        ext = '.gif';
        suffix = '_clip';
        encodeArgs.push('-vf', 'fps=12,scale=480:-1:flags=lanczos');
        break;
      case 'mute':
        ext = '.mp4';
        suffix = '_muted';
        encodeArgs.push('-c:v', 'copy', '-an');
        break;
      case 'speed-1.5x':
        ext = '.mp4';
        suffix = '_1.5x';
        encodeArgs.push('-filter:v', 'setpts=PTS/1.5', '-filter:a', 'atempo=1.5');
        break;
      case 'speed-2x':
        ext = '.mp4';
        suffix = '_2.0x';
        encodeArgs.push('-filter:v', 'setpts=PTS/2.0', '-filter:a', 'atempo=2.0');
        break;
    }

    const outputPath = path.join(parsed.dir, `${parsed.name}${suffix}_${Date.now()}${ext}`);
    const args: string[] = ['-y'];

    if (req.startTime && TIME_RE.test(req.startTime.trim())) {
      args.push('-ss', req.startTime.trim());
    }
    args.push('-i', resolvedInput);
    if (req.endTime && TIME_RE.test(req.endTime.trim())) {
      args.push('-to', req.endTime.trim());
    }

    args.push(...encodeArgs, outputPath);

    const res = await this.runner.run({
      bin: ffmpegBin,
      args,
      timeoutMs: 600_000, // 10 minutes max
    });

    if (res.exitCode !== 0) {
      throw new AppError(
        'PROCESS_CRASH',
        res.stderr.trim().slice(-300) || 'FFmpeg conversion failed',
      );
    }

    const outStats = await fsp.stat(outputPath);
    return {
      outputPath,
      fileSize: outStats.size,
    };
  }

  private async probeDurationSeconds(filePath: string): Promise<number> {
    try {
      const ffprobeBin = await this.depManager.getBinaryPath('ffprobe');
      const res = await this.runner.run({
        bin: ffprobeBin,
        args: [
          '-v',
          'error',
          '-show_entries',
          'format=duration',
          '-of',
          'default=noprint_wrappers=1:nokey=1',
          filePath,
        ],
        timeoutMs: 15_000,
      });
      const val = parseFloat(res.stdout.trim());
      return Number.isFinite(val) && val > 0 ? val : 60;
    } catch {
      return 60;
    }
  }

  async mergeVideos(inputPaths: string[]): Promise<MediaToolResult> {
    if (!Array.isArray(inputPaths) || inputPaths.length < 2) {
      throw new AppError('FS_PATH_INVALID', 'Select at least 2 videos to merge');
    }

    const resolved: string[] = [];
    for (const rawPath of inputPaths) {
      if (!rawPath || rawPath.includes('\0')) {
        throw new AppError('FS_PATH_INVALID', 'Invalid input file path');
      }
      const abs = path.resolve(rawPath);
      const st = await fsp.stat(abs).catch(() => null);
      if (!st || !st.isFile()) {
        throw new AppError('FS_PATH_INVALID', `Input file not found: ${abs}`);
      }
      resolved.push(abs);
    }

    const ffmpegBin = await this.depManager.getBinaryPath('ffmpeg');
    const firstParsed = path.parse(resolved[0]!);
    const outputPath = path.join(firstParsed.dir, `${firstParsed.name}_merged_${Date.now()}.mp4`);
    const listFile = path.join(firstParsed.dir, `.nazzel_concat_${Date.now()}.txt`);
    const listContent = resolved
      .map((p) => `file '${p.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`)
      .join('\n');

    await fsp.writeFile(listFile, listContent, 'utf8');
    try {
      const res = await this.runner.run({
        bin: ffmpegBin,
        args: ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', outputPath],
        timeoutMs: 600_000,
      });
      if (res.exitCode !== 0) {
        throw new AppError('PROCESS_CRASH', res.stderr.trim().slice(-300) || 'FFmpeg merge failed');
      }
      const outStats = await fsp.stat(outputPath);
      return { outputPath, fileSize: outStats.size };
    } finally {
      await fsp.rm(listFile, { force: true }).catch(() => {});
    }
  }
}
