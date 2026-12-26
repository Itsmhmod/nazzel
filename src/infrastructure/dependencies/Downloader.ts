import * as fs from 'fs';
import * as fsp from 'fs/promises';
import * as path from 'path';
import * as crypto from 'crypto';
import { AppError } from '@nazzel/domain/errors.js';
import { NAZZEL_VERSION } from '@nazzel/shared/version.js';
import type {
  DownloadOptions,
  IArtifactDownloader,
} from '../../application/interfaces/IArtifactDownloader.js';

const DEFAULT_INACTIVITY_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_RETRY_DELAY_MS = 500;
const MAX_REDIRECTS = 5;
const RETRYABLE_HTTP_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

function isRetryableStatus(status: number): boolean {
  return RETRYABLE_HTTP_STATUSES.has(status);
}

function parseRetryAfterMs(headerValue: string | null): number | null {
  if (!headerValue) {
    return null;
  }
  const seconds = Number(headerValue.trim());
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(seconds * 1000, 30_000);
  }
  return null;
}

function validateDownloadUrl(rawUrl: string, allowInsecureHttp: boolean): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new AppError('CONFIG_INVALID', `Invalid download URL: ${rawUrl}`);
  }

  if (parsed.protocol !== 'https:' && !(allowInsecureHttp && parsed.protocol === 'http:')) {
    throw new AppError(
      'CONFIG_INVALID',
      `Unsupported protocol "${parsed.protocol}" in download URL. Only HTTPS is allowed.`,
    );
  }

  return parsed;
}

async function sleepWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) {
    return;
  }
  if (signal?.aborted) {
    throw new AppError('CANCELLED', 'Download cancelled');
  }
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      reject(new AppError('CANCELLED', 'Download cancelled'));
    };

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export class Downloader implements IArtifactDownloader {
  async downloadFile(options: DownloadOptions): Promise<void> {
    const {
      url,
      destination,
      expectedSha256,
      timeoutMs,
      inactivityTimeoutMs = DEFAULT_INACTIVITY_TIMEOUT_MS,
      maxRetries = DEFAULT_MAX_RETRIES,
      retryDelayMs = DEFAULT_RETRY_DELAY_MS,
      signal,
      allowInsecureHttp = false,
      onProgress,
    } = options;

    if (signal?.aborted) {
      throw new AppError('CANCELLED', 'Download cancelled');
    }

    // Validate URL upfront (non-retryable)
    validateDownloadUrl(url, allowInsecureHttp);

    if (!destination || destination.trim() === '') {
      throw new AppError('FS_PATH_INVALID', 'Download destination path is required');
    }

    const totalAttempts = Math.max(1, maxRetries + 1);
    let lastError: AppError | undefined;

    for (let attempt = 1; attempt <= totalAttempts; attempt++) {
      if (signal?.aborted) {
        throw new AppError('CANCELLED', 'Download cancelled');
      }

      try {
        await this.executeSingleAttempt({
          url,
          destination,
          expectedSha256,
          timeoutMs,
          inactivityTimeoutMs,
          signal,
          allowInsecureHttp,
          onProgress,
        });
        return;
      } catch (err: unknown) {
        const appErr =
          err instanceof AppError
            ? err
            : new AppError('NETWORK_FAILURE', err instanceof Error ? err.message : String(err));

        lastError = appErr;

        // Never retry non-transient errors
        if (
          appErr.code === 'CANCELLED' ||
          appErr.code === 'VERIFY_FAILURE' ||
          appErr.code === 'CONFIG_INVALID' ||
          appErr.code === 'FS_PATH_INVALID' ||
          appErr.code === 'FS_WRITE_FAILED' ||
          !appErr.recoverable
        ) {
          throw appErr;
        }

        if (attempt < totalAttempts) {
          const retryAfterMs =
            typeof appErr.context['retryAfterMs'] === 'number'
              ? appErr.context['retryAfterMs']
              : null;
          const backoffMs = retryAfterMs ?? retryDelayMs * Math.pow(2, attempt - 1);
          await sleepWithAbort(backoffMs, signal);
        }
      }
    }

    throw lastError ?? new AppError('NETWORK_FAILURE', 'Download failed after retries');
  }

  private async fetchFollowingSafeRedirects(
    initialUrl: string,
    allowInsecureHttp: boolean,
    signal: AbortSignal,
  ): Promise<Response> {
    let currentUrl = initialUrl;

    for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount++) {
      validateDownloadUrl(currentUrl, allowInsecureHttp);

      const response = await fetch(currentUrl, {
        signal,
        redirect: 'manual',
        headers: {
          'User-Agent': `NazzelDownloader/${NAZZEL_VERSION}`,
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) {
          throw new AppError(
            'NETWORK_FAILURE',
            `HTTP ${response.status} redirect missing Location header`,
            { context: { status: response.status } },
          );
        }
        if (redirectCount === MAX_REDIRECTS) {
          throw new AppError('NETWORK_FAILURE', `Too many redirects (max ${MAX_REDIRECTS})`);
        }
        // Cancel redirect body if any to free socket
        await response.body?.cancel().catch(() => {});
        const resolvedNext = new URL(location, currentUrl).toString();
        // Enforce HTTPS on every redirect hop (prevents HTTPS -> HTTP downgrade)
        validateDownloadUrl(resolvedNext, allowInsecureHttp);
        currentUrl = resolvedNext;
        continue;
      }

      return response;
    }

    throw new AppError('NETWORK_FAILURE', `Too many redirects (max ${MAX_REDIRECTS})`);
  }

  private async executeSingleAttempt(options: {
    url: string;
    destination: string;
    expectedSha256?: string | undefined;
    timeoutMs?: number | undefined;
    inactivityTimeoutMs: number;
    signal?: AbortSignal | undefined;
    allowInsecureHttp: boolean;
    onProgress?: ((downloaded: number, total: number) => void) | undefined;
  }): Promise<void> {
    const {
      url,
      destination,
      expectedSha256,
      timeoutMs,
      inactivityTimeoutMs,
      signal,
      allowInsecureHttp,
      onProgress,
    } = options;

    const dir = path.dirname(destination);
    try {
      await fsp.mkdir(dir, { recursive: true });
    } catch (err: unknown) {
      throw AppError.from('FS_WRITE_FAILED', err, { destination });
    }

    const tempSuffix = `${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}`;
    const tempPath = `${destination}.part.${tempSuffix}`;

    const attemptController = new AbortController();
    let abortReason: 'external' | 'total_timeout' | 'inactivity_timeout' | null = null;

    const onExternalAbort = () => {
      abortReason = 'external';
      attemptController.abort();
    };
    signal?.addEventListener('abort', onExternalAbort, { once: true });

    let totalTimer: NodeJS.Timeout | null = null;
    let inactivityTimer: NodeJS.Timeout | null = null;

    const resetInactivityTimer = () => {
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
      }
      if (inactivityTimeoutMs > 0) {
        inactivityTimer = setTimeout(() => {
          abortReason = 'inactivity_timeout';
          attemptController.abort();
        }, inactivityTimeoutMs);
      }
    };

    const clearTimers = () => {
      if (totalTimer) {
        clearTimeout(totalTimer);
        totalTimer = null;
      }
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
      }
      signal?.removeEventListener('abort', onExternalAbort);
    };

    if (timeoutMs && timeoutMs > 0) {
      totalTimer = setTimeout(() => {
        abortReason = 'total_timeout';
        attemptController.abort();
      }, timeoutMs);
    }

    let writeStream: fs.WriteStream | null = null;
    let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;

    const cleanupTempFile = async () => {
      clearTimers();
      if (reader) {
        await reader.cancel().catch(() => {});
        reader = null;
      }
      if (writeStream) {
        const ws = writeStream;
        writeStream = null;
        if (!ws.destroyed) {
          ws.destroy();
        }
        if (!ws.closed) {
          await new Promise<void>((resolve) => {
            ws.once('close', () => resolve());
            // Fallback in case close was already emitted
            setTimeout(resolve, 50);
          });
        }
      }
      await fsp.rm(tempPath, { force: true }).catch(() => {});
    };

    try {
      resetInactivityTimer();
      const response = await this.fetchFollowingSafeRedirects(
        url,
        allowInsecureHttp,
        attemptController.signal,
      );

      if (!response.ok) {
        await response.body?.cancel().catch(() => {});
        const retryable = isRetryableStatus(response.status);
        const retryAfterMs = parseRetryAfterMs(response.headers?.get?.('retry-after') ?? null);
        const context: Record<string, unknown> = { status: response.status };
        if (retryAfterMs !== null) {
          context['retryAfterMs'] = retryAfterMs;
        }
        const err = new AppError('NETWORK_FAILURE', `HTTP ${response.status}`, { context });
        if (!retryable) {
          // Mark non-retryable 4xx (404, 403, etc.) so retry loop stops immediately
          (err as { recoverable: boolean }).recoverable = false;
        }
        throw err;
      }

      if (!response.body) {
        throw new AppError('NETWORK_FAILURE', 'No response body');
      }

      const contentLengthHeader = response.headers?.get?.('content-length');
      const contentEncoding = response.headers?.get?.('content-encoding');
      const expectedLength =
        contentLengthHeader && !contentEncoding ? parseInt(contentLengthHeader, 10) : 0;
      const total = Number.isFinite(expectedLength) && expectedLength > 0 ? expectedLength : 0;

      const hash = expectedSha256 ? crypto.createHash('sha256') : null;
      let downloaded = 0;

      writeStream = fs.createWriteStream(tempPath);
      const streamState: { error: Error | null } = { error: null };
      writeStream.on('error', (err) => {
        streamState.error = err;
      });

      reader = response.body.getReader();

      while (true) {
        resetInactivityTimer();
        const { done, value } = await reader.read();
        if (done) {
          break;
        }

        if (streamState.error) {
          throw new AppError('FS_WRITE_FAILED', streamState.error.message);
        }

        downloaded += value.length;
        if (hash) {
          hash.update(value);
        }
        if (onProgress) {
          onProgress(downloaded, total);
        }

        const canWrite = writeStream.write(value);
        if (!canWrite) {
          await new Promise<void>((resolve, reject) => {
            const onError = (err: Error) => {
              writeStream?.removeListener('drain', onDrain);
              reject(new AppError('FS_WRITE_FAILED', err.message));
            };
            const onDrain = () => {
              writeStream?.removeListener('error', onError);
              resolve();
            };
            writeStream!.once('error', onError);
            writeStream!.once('drain', onDrain);
          });
        }
      }

      // Close and flush writeStream completely before verifying & renaming (critical on Windows)
      const wsToClose = writeStream;
      await new Promise<void>((resolve, reject) => {
        if (streamState.error) {
          reject(new AppError('FS_WRITE_FAILED', streamState.error.message));
          return;
        }
        wsToClose.once('error', (err) => reject(new AppError('FS_WRITE_FAILED', err.message)));
        wsToClose.once('close', () => resolve());
        wsToClose.end();
      });
      writeStream = null;
      reader = null;
      clearTimers();

      // Verify Content-Length completeness if server provided an uncompressed Content-Length
      if (total > 0 && downloaded !== total) {
        throw new AppError(
          'NETWORK_FAILURE',
          `Truncated download: expected ${total} bytes, received ${downloaded} bytes`,
          { context: { expectedBytes: total, downloadedBytes: downloaded } },
        );
      }

      // Verify SHA-256 before atomic promotion
      if (expectedSha256 && hash) {
        const actualSha256 = hash.digest('hex').toLowerCase();
        if (actualSha256 !== expectedSha256.toLowerCase()) {
          throw new AppError(
            'VERIFY_FAILURE',
            `Checksum mismatch. Expected ${expectedSha256}, got ${actualSha256}`,
          );
        }
      }

      // Atomic promotion from tempPath to destination
      try {
        await fsp.rename(tempPath, destination);
      } catch (err: unknown) {
        throw AppError.from('FS_WRITE_FAILED', err, { tempPath, destination });
      }
    } catch (err: unknown) {
      await cleanupTempFile();

      if (abortReason === 'external' || signal?.aborted) {
        throw new AppError('CANCELLED', 'Download cancelled');
      }
      if (abortReason === 'total_timeout') {
        throw new AppError('NETWORK_FAILURE', 'Request timed out');
      }
      if (abortReason === 'inactivity_timeout') {
        throw new AppError('NETWORK_FAILURE', 'Download stalled (inactivity timeout)');
      }
      if (err instanceof AppError) {
        throw err;
      }
      if (err instanceof Error && err.name === 'AbortError') {
        throw new AppError('NETWORK_FAILURE', 'Request timed out');
      }
      throw new AppError('NETWORK_FAILURE', err instanceof Error ? err.message : String(err));
    }
  }
}
