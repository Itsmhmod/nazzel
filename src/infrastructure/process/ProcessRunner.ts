import { execa } from 'execa';
import { createInterface } from 'readline';
import { stat } from 'fs/promises';
import * as path from 'path';
import { AppError } from '@nazzel/domain/errors.js';
import type { IProcessArgs, IProcessResult } from '@nazzel/domain/types.js';
import type { IProcessRunner } from '../../application/interfaces/IProcessRunner.js';

export class ProcessRunner implements IProcessRunner {
  private async validateBinPath(bin: string): Promise<void> {
    if (!bin || bin.trim() === '' || bin === '.') {
      throw AppError.from('PROCESS_CRASH', new Error('Executable path is missing or invalid'), {
        bin,
      });
    }

    // If it contains a separator, it must be an absolute path
    if (bin.includes('/') || bin.includes('\\')) {
      if (!path.isAbsolute(bin)) {
        throw AppError.from('PROCESS_CRASH', new Error('Relative executable paths are forbidden'), {
          bin,
        });
      }
      try {
        const stats = await stat(bin);
        if (stats.isDirectory()) {
          throw AppError.from('PROCESS_CRASH', new Error('Executable path is a directory'), {
            bin,
          });
        }
      } catch (err: any) {
        if (AppError.is(err)) {
          throw err;
        }
        if (err.code === 'ENOENT') {
          throw AppError.from('PROCESS_CRASH', new Error('Executable path does not exist'), {
            bin,
          });
        }
        throw AppError.from('PROCESS_CRASH', err, { bin });
      }
    }
  }

  async run(args: IProcessArgs): Promise<IProcessResult> {
    await this.validateBinPath(args.bin);
    try {
      const execaOptions: any = { reject: false, shell: false };
      if (args.cwd !== undefined) {
        execaOptions.cwd = args.cwd;
      }
      if (args.env !== undefined) {
        execaOptions.env = args.env;
      }
      if (args.signal !== undefined) {
        execaOptions.cancelSignal = args.signal;
      }
      if (args.timeoutMs !== undefined) {
        execaOptions.timeout = args.timeoutMs;
      }

      const result = await execa(args.bin, args.args, execaOptions);

      return {
        exitCode: result.exitCode ?? -1,
        stdout: typeof result.stdout === 'string' ? result.stdout : '',
        stderr: typeof result.stderr === 'string' ? result.stderr : '',
      };
    } catch (error: any) {
      if (error.isCanceled) {
        throw AppError.from('CANCELLED', new Error('Process cancelled'), { bin: args.bin });
      }
      if (error.timedOut) {
        throw AppError.from('PROCESS_CRASH', new Error('Process timed out'), {
          bin: args.bin,
          timeoutMs: args.timeoutMs,
        });
      }
      throw AppError.from('PROCESS_CRASH', error, { bin: args.bin });
    }
  }

  async *spawn(args: IProcessArgs): AsyncGenerator<string, void, unknown> {
    await this.validateBinPath(args.bin);
    const execaOptions: any = { reject: false, shell: false };
    if (args.cwd !== undefined) {
      execaOptions.cwd = args.cwd;
    }
    if (args.env !== undefined) {
      execaOptions.env = args.env;
    }
    if (args.signal !== undefined) {
      execaOptions.cancelSignal = args.signal;
    }
    if (args.timeoutMs !== undefined) {
      execaOptions.timeout = args.timeoutMs;
    }

    const child = execa(args.bin, args.args, execaOptions);

    if (!child.stdout || !child.stderr) {
      throw AppError.from('PROCESS_CRASH', new Error('Failed to get process streams'), {
        bin: args.bin,
      });
    }

    let stderrBuffer = '';
    const lineQueue: string[] = [];
    let notify: (() => void) | null = null;
    let stdoutEnded = false;
    let stderrEnded = false;

    const wake = () => {
      if (notify) {
        const fn = notify;
        notify = null;
        fn();
      }
    };

    const pushLine = (line: string) => {
      lineQueue.push(line);
      wake();
    };

    const rl = createInterface({
      input: child.stdout as unknown as NodeJS.ReadableStream,
      crlfDelay: Infinity,
    });
    rl.on('line', (line) => pushLine(line));
    rl.on('close', () => {
      stdoutEnded = true;
      wake();
    });

    // Stream progress lines from stderr (yt-dlp --progress-template & ffmpeg \r progress)
    // while keeping bounded stderrBuffer for error reporting on non-zero exit.
    let stderrPartial = '';
    child.stderr.on('data', (chunk) => {
      const text = chunk.toString();
      stderrBuffer += text;
      if (stderrBuffer.length > 65536) {
        stderrBuffer = stderrBuffer.slice(-65536);
      }

      stderrPartial += text;
      const parts = stderrPartial.split(/\r\n|\n|\r/);
      stderrPartial = parts.pop() ?? '';
      for (const rawLine of parts) {
        const trimmed = rawLine.trim();
        if (
          trimmed.startsWith('NAZZEL_PROGRESS|') ||
          trimmed.startsWith('NAZZEL_POST|') ||
          trimmed.startsWith('NAZZEL_FILEPATH|') ||
          /\btime=\d{2}:\d{2}:\d{2}(?:\.\d+)?/.test(trimmed)
        ) {
          pushLine(trimmed);
        }
      }
    });
    child.stderr.on('end', () => {
      stderrEnded = true;
      wake();
    });
    child.stderr.on('close', () => {
      stderrEnded = true;
      wake();
    });

    // Guarantee loop termination if the child settles/cancels before stream 'end' fires
    void Promise.resolve(child).finally(() => {
      stdoutEnded = true;
      stderrEnded = true;
      wake();
    });

    while (lineQueue.length > 0 || !stdoutEnded || !stderrEnded) {
      if (lineQueue.length > 0) {
        yield lineQueue.shift()!;
      } else {
        await new Promise<void>((resolve) => {
          notify = resolve;
        });
      }
    }

    const result = await child;

    if (result.isCanceled) {
      throw AppError.from('CANCELLED', new Error('Process cancelled'), { bin: args.bin });
    }

    if (result.timedOut) {
      throw AppError.from('PROCESS_CRASH', new Error('Process timed out'), {
        bin: args.bin,
        timeoutMs: args.timeoutMs,
      });
    }

    if (result.exitCode !== 0) {
      const errorMsg = stderrBuffer.trim() || 'Process exited with non-zero code';
      throw AppError.from('PROCESS_CRASH', new Error(errorMsg), {
        bin: args.bin,
        exitCode: result.exitCode,
      });
    }
  }
}
