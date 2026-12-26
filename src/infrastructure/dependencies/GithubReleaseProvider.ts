import { AppError } from '@nazzel/domain/errors.js';
import { NAZZEL_VERSION } from '@nazzel/shared/version.js';
import { z } from 'zod';

const REQUEST_TIMEOUT_MS = 30_000;

export const GithubAssetSchema = z.object({
  name: z.string().min(1),
  browser_download_url: z.string().url(),
  size: z.number().int().nonnegative().optional(),
  content_type: z.string().optional(),
});

export const GithubReleaseSchema = z.object({
  tag_name: z.string().min(1),
  assets: z.array(GithubAssetSchema),
  prerelease: z.boolean(),
  draft: z.boolean(),
});

export type GithubAsset = z.infer<typeof GithubAssetSchema>;
export type GithubRelease = z.infer<typeof GithubReleaseSchema>;

export class GithubReleaseProvider {
  static async getReleaseByTag(repo: string, tag: string): Promise<GithubRelease> {
    const url = `https://api.github.com/repos/${repo}/releases/tags/${tag}`;
    const headers: Record<string, string> = {
      'User-Agent': `NazzelDownloader/${NAZZEL_VERSION}`,
      Accept: 'application/vnd.github.v3+json',
    };
    if (process.env['GITHUB_TOKEN']) {
      headers['Authorization'] = `token ${process.env['GITHUB_TOKEN']}`;
    }
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

    if (!response.ok) {
      throw new AppError(
        'NETWORK_FAILURE',
        `GitHub API Error ${response.status} for ${repo} tag ${tag}`,
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = await response.json();
    } catch {
      throw new AppError('NETWORK_FAILURE', 'Invalid JSON from GitHub API');
    }

    const validation = GithubReleaseSchema.safeParse(parsedJson);
    if (!validation.success) {
      throw new AppError('NETWORK_FAILURE', 'Malformed release data from GitHub API');
    }

    return validation.data;
  }

  static async getLatestRelease(repo: string): Promise<GithubRelease> {
    const url = `https://api.github.com/repos/${repo}/releases/latest`;
    const headers: Record<string, string> = {
      'User-Agent': `NazzelDownloader/${NAZZEL_VERSION}`,
      Accept: 'application/vnd.github.v3+json',
    };
    if (process.env['GITHUB_TOKEN']) {
      headers['Authorization'] = `token ${process.env['GITHUB_TOKEN']}`;
    }
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

    if (!response.ok) {
      throw new AppError('NETWORK_FAILURE', `GitHub API Error ${response.status} for ${repo}`);
    }

    let parsedJson: unknown;
    try {
      parsedJson = await response.json();
    } catch {
      throw new AppError('NETWORK_FAILURE', 'Invalid JSON from GitHub API');
    }

    const validation = GithubReleaseSchema.safeParse(parsedJson);
    if (!validation.success) {
      throw new AppError('NETWORK_FAILURE', 'Malformed release data from GitHub API');
    }

    return validation.data;
  }

  static async downloadChecksums(url: string): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      'User-Agent': `NazzelDownloader/${NAZZEL_VERSION}`,
    };
    if (process.env['GITHUB_TOKEN']) {
      headers['Authorization'] = `token ${process.env['GITHUB_TOKEN']}`;
    }
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

    if (!response.ok) {
      throw new AppError('NETWORK_FAILURE', `HTTP Error ${response.status} getting checksums`);
    }

    const data = await response.text();
    const checksums: Record<string, string> = {};
    const lines = data.split('\n');
    let psHash = '';

    const sha256Regex = /^[a-fA-F0-9]{64}$/;

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }

      if (trimmed.startsWith('Hash')) {
        psHash = trimmed.split(/:\s+/)[1] || trimmed.split(/\s+/).pop() || '';
        continue;
      }
      if (trimmed.startsWith('Path')) {
        const psPath = trimmed.split(/:\s+/)[1] || trimmed.split(/\s+/).pop() || '';
        const basename = psPath.split(/[/\\]/).pop();
        if (psHash && basename) {
          const hash = psHash.toLowerCase();
          if (!sha256Regex.test(hash)) {
            throw new AppError('NETWORK_FAILURE', 'Malformed checksum format');
          }
          if (checksums[basename] && checksums[basename] !== hash) {
            throw new AppError('NETWORK_FAILURE', 'Duplicate filename entry in checksums');
          }
          checksums[basename] = hash;
          psHash = ''; // Reset for the next entry
        }
        continue;
      }

      // SHA256SUMS format usually: <hash>  <filename> or <hash> *<filename>
      const parts = trimmed.split(/\s+/);
      const firstPart = parts[0];
      if (parts.length >= 2 && firstPart && /^[a-fA-F0-9]{64}$/.test(firstPart)) {
        const hash = firstPart.toLowerCase();
        const filename = parts.slice(1).join(' ').replace(/^\*/, '');
        if (hash && filename) {
          if (checksums[filename] && checksums[filename] !== hash) {
            throw new AppError('NETWORK_FAILURE', 'Duplicate filename entry in checksums');
          }
          checksums[filename] = hash;
        }
      }
    }

    if (Object.keys(checksums).length === 0) {
      throw new AppError('NETWORK_FAILURE', 'Malformed checksum file: no valid entries found');
    }

    return checksums;
  }
}
