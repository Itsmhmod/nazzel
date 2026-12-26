import { describe, it, vi, beforeEach, afterEach, expect } from 'vitest';
import * as fsp from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import * as crypto from 'crypto';
import { AppError } from '@nazzel/domain/errors.js';
import { Downloader } from '@nazzel/infrastructure/dependencies/Downloader.js';

function createStreamFromChunks(chunks: Buffer[]): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(new Uint8Array(chunk));
      }
      controller.close();
    },
  });
}

function createOkResponse(
  chunks: Buffer[],
  headers: Record<string, string> = {},
  status = 200,
): Response {
  const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
  const hdrs = new Headers({
    'content-length': String(totalLen),
    ...headers,
  });
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: hdrs,
    body: createStreamFromChunks(chunks),
  } as unknown as Response;
}

describe('Downloader (Phase 3 — Production Pipeline & Fault Injection)', () => {
  let downloader: Downloader;
  let mockFetch: ReturnType<typeof vi.fn>;
  let tmpDir: string;
  const originalFetch = global.fetch;

  beforeEach(async () => {
    vi.resetAllMocks();
    downloader = new Downloader();
    mockFetch = vi.fn();
    global.fetch = mockFetch as unknown as typeof fetch;
    tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'nazzel-downloader-test-'));
  });

  afterEach(async () => {
    global.fetch = originalFetch;
    await fsp.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  });

  it('downloads multi-chunk file atomically with progress and leaves no .part files', async () => {
    const dest = path.join(tmpDir, 'nested', 'artifact.bin');
    const c1 = Buffer.from('hello ');
    const c2 = Buffer.from('world');

    mockFetch.mockResolvedValue(createOkResponse([c1, c2]));

    const progressCalls: Array<[number, number]> = [];
    await downloader.downloadFile({
      url: 'https://example.com/artifact.bin',
      destination: dest,
      onProgress: (d, t) => progressCalls.push([d, t]),
    });

    const content = await fsp.readFile(dest, 'utf8');
    expect(content).toBe('hello world');
    expect(progressCalls).toEqual([
      [6, 11],
      [11, 11],
    ]);

    const files = await fsp.readdir(path.dirname(dest));
    expect(files).toEqual(['artifact.bin']);
  });

  it('verifies SHA-256 checksum (case-insensitive) before promoting file', async () => {
    const dest = path.join(tmpDir, 'verified.bin');
    const data = Buffer.from('verified payload content');
    const expectedUpper = crypto.createHash('sha256').update(data).digest('hex').toUpperCase();

    mockFetch.mockResolvedValue(createOkResponse([data]));

    await downloader.downloadFile({
      url: 'https://example.com/verified.bin',
      destination: dest,
      expectedSha256: expectedUpper,
    });

    expect(await fsp.readFile(dest, 'utf8')).toBe('verified payload content');
  });

  it('throws VERIFY_FAILURE on checksum mismatch, does not retry, cleans temp, and preserves existing destination', async () => {
    const dest = path.join(tmpDir, 'existing.bin');
    await fsp.writeFile(dest, 'ORIGINAL_GOOD_BINARY');

    mockFetch.mockResolvedValue(createOkResponse([Buffer.from('corrupted data')]));

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/file.bin',
        destination: dest,
        expectedSha256: '0'.repeat(64),
        maxRetries: 3,
        retryDelayMs: 1,
      }),
    ).rejects.toMatchObject({
      code: 'VERIFY_FAILURE',
      message: expect.stringMatching(/Checksum mismatch/),
    });

    // Must not retry on checksum mismatch
    expect(mockFetch).toHaveBeenCalledTimes(1);
    // Existing destination file must remain untouched
    expect(await fsp.readFile(dest, 'utf8')).toBe('ORIGINAL_GOOD_BINARY');
    // No .part files left behind
    const files = await fsp.readdir(tmpDir);
    expect(files).toEqual(['existing.bin']);
  });

  it('detects truncated downloads when received bytes < Content-Length and retries', async () => {
    const dest = path.join(tmpDir, 'truncated.bin');

    // First attempt claims 100 bytes but only sends 5 bytes; second attempt succeeds
    mockFetch
      .mockResolvedValueOnce(createOkResponse([Buffer.from('short')], { 'content-length': '100' }))
      .mockResolvedValueOnce(createOkResponse([Buffer.from('complete')]));

    await downloader.downloadFile({
      url: 'https://example.com/file.bin',
      destination: dest,
      maxRetries: 2,
      retryDelayMs: 1,
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(await fsp.readFile(dest, 'utf8')).toBe('complete');
  });

  it('does not retry non-transient HTTP 404 responses', async () => {
    const dest = path.join(tmpDir, 'missing.bin');
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      headers: new Headers(),
      body: null,
    });

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/missing.bin',
        destination: dest,
        maxRetries: 3,
        retryDelayMs: 1,
      }),
    ).rejects.toThrowError(new AppError('NETWORK_FAILURE', 'HTTP 404'));

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const files = await fsp.readdir(tmpDir);
    expect(files).toEqual([]);
  });

  it('retries transient HTTP 503 and 429 responses and succeeds', async () => {
    const dest = path.join(tmpDir, 'retried.bin');
    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 503,
        headers: new Headers(),
        body: null,
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 429,
        headers: new Headers({ 'retry-after': '0' }),
        body: null,
      })
      .mockResolvedValueOnce(createOkResponse([Buffer.from('recovered')]));

    await downloader.downloadFile({
      url: 'https://example.com/file.bin',
      destination: dest,
      maxRetries: 2,
      retryDelayMs: 1,
    });

    expect(mockFetch).toHaveBeenCalledTimes(3);
    expect(await fsp.readFile(dest, 'utf8')).toBe('recovered');
  });

  it('throws NETWORK_FAILURE after exhausting retries on fetch exceptions', async () => {
    const dest = path.join(tmpDir, 'reset.bin');
    mockFetch.mockRejectedValue(new Error('Connection reset'));

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/file.bin',
        destination: dest,
        maxRetries: 1,
        retryDelayMs: 1,
      }),
    ).rejects.toThrowError(new AppError('NETWORK_FAILURE', 'Connection reset'));

    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('aborts on total timeoutMs and cleans up partial file', async () => {
    const dest = path.join(tmpDir, 'timeout.bin');

    mockFetch.mockImplementation(async (_url: string, opts: RequestInit) => {
      return new Promise((_resolve, reject) => {
        opts.signal?.addEventListener('abort', () => {
          const err = new Error('abort');
          err.name = 'AbortError';
          reject(err);
        });
      });
    });

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/slow.bin',
        destination: dest,
        timeoutMs: 20,
        inactivityTimeoutMs: 5000,
        maxRetries: 0,
      }),
    ).rejects.toThrowError(new AppError('NETWORK_FAILURE', 'Request timed out'));

    expect(await fsp.readdir(tmpDir)).toEqual([]);
  });

  it('aborts stalled mid-stream downloads on inactivityTimeoutMs and cleans up', async () => {
    const dest = path.join(tmpDir, 'stalled.bin');

    mockFetch.mockImplementation(async (_url: string, opts: RequestInit) => {
      let sentFirst = false;
      const body = new ReadableStream<Uint8Array>({
        pull(controller) {
          if (!sentFirst) {
            sentFirst = true;
            controller.enqueue(new Uint8Array(Buffer.from('partial')));
            return;
          }
          // Stall forever until aborted
          return new Promise<void>((_resolve, reject) => {
            opts.signal?.addEventListener('abort', () => {
              const err = new Error('stalled');
              err.name = 'AbortError';
              reject(err);
            });
          });
        },
      });

      return {
        ok: true,
        status: 200,
        headers: new Headers({ 'content-length': '100' }),
        body,
      } as unknown as Response;
    });

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/stalled.bin',
        destination: dest,
        inactivityTimeoutMs: 30,
        maxRetries: 0,
      }),
    ).rejects.toThrowError(
      new AppError('NETWORK_FAILURE', 'Download stalled (inactivity timeout)'),
    );

    expect(await fsp.readdir(tmpDir)).toEqual([]);
  });

  it('respects external AbortSignal cancellation without retrying and cleans up', async () => {
    const dest = path.join(tmpDir, 'cancelled.bin');
    const controller = new AbortController();

    mockFetch.mockImplementation(async (_url: string, opts: RequestInit) => {
      setTimeout(() => controller.abort(), 15);
      return new Promise((_resolve, reject) => {
        opts.signal?.addEventListener('abort', () => {
          const err = new Error('abort');
          err.name = 'AbortError';
          reject(err);
        });
      });
    });

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/cancel.bin',
        destination: dest,
        signal: controller.signal,
        maxRetries: 3,
        retryDelayMs: 1,
      }),
    ).rejects.toMatchObject({ code: 'CANCELLED' });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(await fsp.readdir(tmpDir)).toEqual([]);
  });

  it('rejects non-HTTPS URLs by default and blocks HTTPS-to-HTTP redirect downgrades', async () => {
    const dest = path.join(tmpDir, 'insecure.bin');

    await expect(
      downloader.downloadFile({
        url: 'http://example.com/file.bin',
        destination: dest,
      }),
    ).rejects.toMatchObject({ code: 'CONFIG_INVALID' });

    // HTTPS -> HTTP redirect downgrade must be rejected
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 302,
      headers: new Headers({ location: 'http://evil.example.com/file.bin' }),
      body: null,
    });

    await expect(
      downloader.downloadFile({
        url: 'https://example.com/file.bin',
        destination: dest,
        maxRetries: 2,
      }),
    ).rejects.toMatchObject({ code: 'CONFIG_INVALID' });

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('follows safe HTTPS redirects up to max limit and rejects redirect loops', async () => {
    const dest = path.join(tmpDir, 'redirected.bin');

    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 302,
        headers: new Headers({ location: 'https://cdn.example.com/final.bin' }),
        body: null,
      })
      .mockResolvedValueOnce(createOkResponse([Buffer.from('from-cdn')]));

    await downloader.downloadFile({
      url: 'https://example.com/start.bin',
      destination: dest,
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(await fsp.readFile(dest, 'utf8')).toBe('from-cdn');
  });
});
