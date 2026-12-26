import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GithubReleaseProvider } from '../../../../src/infrastructure/dependencies/GithubReleaseProvider.js';

// GithubReleaseProvider uses globalThis.fetch — mock it directly.
const mockFetch = vi.fn();

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubGlobal('fetch', mockFetch);
});

describe('GithubReleaseProvider', () => {
  it('getLatestRelease fetches correctly', async () => {
    const payload = { tag_name: 'v1.0.0', assets: [], prerelease: false, draft: false };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => payload,
    });

    const result = await GithubReleaseProvider.getLatestRelease('owner/repo');
    expect(result.tag_name).toBe('v1.0.0');
    expect(mockFetch).toHaveBeenCalledOnce();
    const [calledUrl] = mockFetch.mock.calls[0] as [string, ...unknown[]];
    expect(calledUrl).toContain('api.github.com/repos/owner/repo/releases/latest');
  });

  it('downloadChecksums parses checksums correctly', async () => {
    const hash1 = 'a'.repeat(64);
    const hash2 = 'b'.repeat(64);
    const body = `${hash1}  file1.zip\n${hash2}  file2.tar.xz\n`;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      text: async () => body,
    });

    const result = await GithubReleaseProvider.downloadChecksums('https://example.com/SHA256SUMS');
    expect(result['file1.zip']).toBe(hash1);
    expect(result['file2.tar.xz']).toBe(hash2);
  });

  it('downloadChecksums rejects duplicate filename', async () => {
    const hash1 = 'a'.repeat(64);
    const hash2 = 'b'.repeat(64);
    const body = `${hash1}  file1.zip\n${hash2}  file1.zip\n`;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      text: async () => body,
    });

    await expect(
      GithubReleaseProvider.downloadChecksums('https://example.com/SHA256SUMS'),
    ).rejects.toMatchObject({
      code: 'NETWORK_FAILURE',
      message: 'Duplicate filename entry in checksums',
    });
  });

  it('downloadChecksums rejects invalid length hash', async () => {
    const hash1 = 'a'.repeat(63); // One short
    const body = `${hash1}  file1.zip\n`;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      text: async () => body,
    });

    await expect(
      GithubReleaseProvider.downloadChecksums('https://example.com/SHA256SUMS'),
    ).rejects.toMatchObject({
      code: 'NETWORK_FAILURE',
      message: 'Malformed checksum file: no valid entries found',
    });
  });

  it('getLatestRelease throws on non-200', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({}),
    });

    await expect(GithubReleaseProvider.getLatestRelease('owner/repo')).rejects.toMatchObject({
      code: 'NETWORK_FAILURE',
    });
  });
});
