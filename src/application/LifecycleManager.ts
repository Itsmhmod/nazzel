import { AppError } from '@nazzel/domain/errors.js';
import { NAZZEL_VERSION } from '../shared/version.js';
import type { IReleaseProvider } from './interfaces/IReleaseProvider.js';
import type { IArtifactDownloader } from './interfaces/IArtifactDownloader.js';
import type { ILifecyclePlatform } from './interfaces/ILifecyclePlatform.js';
import type { IDependencyManager } from './interfaces/IDependencyManager.js';
import { SemVer } from '../shared/semver.js';

export interface UpdateCheckResult {
  currentVersion: string;
  latestVersion: string;
  hasUpdate: boolean;
  platform: string;
  arch: string;
}

export class LifecycleManager {
  private readonly REPO = 'Itsmhmod/nazzel';

  constructor(
    private readonly platform: ILifecyclePlatform,
    private readonly releaseProvider: IReleaseProvider,
    private readonly downloader: IArtifactDownloader,
  ) {}

  // Simple semantic version comparator (e.g. 0.1.0 vs 0.1.1)
  // Prereleases like 0.1.0-test1 are ignored as we only fetch latest stable releases via GithubReleaseProvider.getLatestRelease.
  // If explicitly requested, we can do a naive compare.
  private compareVersions(v1: string, v2: string): number {
    try {
      return SemVer.parse(v1).compare(SemVer.parse(v2));
    } catch {
      // Fallback if versions are malformed, should not happen for official releases
      return v1.localeCompare(v2);
    }
  }

  public async checkUpdate(): Promise<UpdateCheckResult> {
    const release = await this.releaseProvider.getLatestRelease(this.REPO);
    const latestVersion = release.tag_name.replace(/^v/, '');
    const { platform, arch } = this.platform.getPlatformArch();

    // Do not automatically select prereleases (already handled if we use /releases/latest endpoint which ignores prereleases unless there are no stable ones).
    const cmp = this.compareVersions(latestVersion, NAZZEL_VERSION);

    return {
      currentVersion: NAZZEL_VERSION,
      latestVersion,
      hasUpdate: cmp > 0,
      platform,
      arch,
    };
  }

  public async update(targetVersion?: string): Promise<string> {
    if (this.platform.isDev()) {
      throw new AppError(
        'UPDATE_FAILED',
        'Nazzel is running from a development environment. Cannot self-update source code.',
      );
    }

    let release;
    if (targetVersion) {
      const tag = targetVersion.startsWith('v') ? targetVersion : `v${targetVersion}`;
      release = await this.releaseProvider.getReleaseByTag(this.REPO, tag);
    } else {
      release = await this.releaseProvider.getLatestRelease(this.REPO);
    }

    const version = release.tag_name.replace(/^v/, '');

    // Downgrade protection
    if (!targetVersion && this.compareVersions(version, NAZZEL_VERSION) <= 0) {
      return `Already up to date: ${NAZZEL_VERSION}`;
    }

    const { platform, arch } = this.platform.getPlatformArch();
    const assetName = `nazzel-${version}-${platform}-${arch}${platform === 'windows' ? '.exe' : ''}`;

    const asset = release.assets.find((a: any) => a.name === assetName);
    if (!asset) {
      throw new AppError('UPDATE_FAILED', `No release artifact found for ${assetName}`);
    }

    const fd = this.platform.acquireLock();
    const tmpExe = this.platform.getTempExePath(platform);

    try {
      // Get SHA256SUMS
      process.stderr.write('Fetching SHA256SUMS...\n');
      const checksumsUrl = `https://github.com/${this.REPO}/releases/download/${release.tag_name}/SHA256SUMS`;
      let checksums: Record<string, string>;
      try {
        checksums = await this.releaseProvider.downloadChecksums(checksumsUrl);
      } catch (e: any) {
        throw new AppError('UPDATE_FAILED', `Failed to download checksums: ${e.message}`);
      }

      const expectedSha256 = checksums[assetName];
      if (!expectedSha256) {
        throw new AppError(
          'UPDATE_FAILED',
          `Checksum for ${assetName} missing in SHA256SUMS file.`,
        );
      }

      // Download
      const startedAt = new Date().toISOString();
      this.platform.writeUpdateJournal?.({
        state: 'STAGING',
        targetVersion: version,
        tempExePath: tmpExe,
        startedAt,
      });

      process.stderr.write('Downloading artifact: ' + asset.browser_download_url + '\n');
      await this.downloader.downloadFile({
        url: asset.browser_download_url,
        destination: tmpExe,
        expectedSha256,
      });
      process.stderr.write('Download complete. Performing file replacement...\n');

      this.platform.writeUpdateJournal?.({
        state: 'SWAPPING',
        targetVersion: version,
        tempExePath: tmpExe,
        startedAt,
      });

      await this.platform.replaceExecutable(tmpExe);

      this.platform.writeUpdateJournal?.({
        state: 'VERIFYING',
        targetVersion: version,
        tempExePath: tmpExe,
        startedAt,
      });

      // Verify new executable executes correctly
      if (!this.platform.verifyExecutable(this.platform.getExePath(), version)) {
        this.platform.rollbackExecutable();
        this.platform.clearUpdateJournal?.();
        throw new AppError(
          'UPDATE_FAILED',
          'New executable failed verification. Rolled back successfully.',
        );
      }

      this.platform.cleanupBackupExecutable();
      this.platform.clearUpdateJournal?.();

      return `Updated to Nazzel ${version}`;
    } finally {
      this.platform.releaseLock(fd);
    }
  }

  public async repair(depManager: IDependencyManager): Promise<string[]> {
    let fd: number;
    const repairs: string[] = [];

    try {
      fd = this.platform.acquireLock();
    } catch (e: any) {
      if (e.code === 'UPDATE_FAILED' && e.message.includes('Stale lock?')) {
        const clearedMsg = this.platform.clearStaleLock();
        if (!clearedMsg) {
          throw e;
        }

        repairs.push(clearedMsg);
        fd = this.platform.acquireLock();
      } else {
        throw e;
      }
    }

    try {
      // 1. Recover any interrupted update journal first
      const journalRecovery = this.platform.recoverInterruptedUpdate?.();
      if (journalRecovery) {
        repairs.push(journalRecovery);
      }

      // 2. Check for old backup files from updates and clean them up
      if (!this.platform.isDev()) {
        this.platform.cleanupBackupExecutable();
        repairs.push('Cleaned up stale backup executable.'); // always added for repair feedback, even if didn't exist
      }

      // 2. Ensure dependencies
      try {
        const installedOk = await depManager.installMissing();
        if (installedOk) {
          repairs.push('Verified managed dependencies (yt-dlp, ffmpeg, ffprobe, deno).');
        } else {
          repairs.push(
            'One or more managed dependencies failed to install. Run `nazzel doctor` for details.',
          );
        }
      } catch (e: any) {
        repairs.push(`Dependency repair failed: ${e.message}`);
      }

      return repairs.length > 0 ? repairs : ['No repairs were necessary.'];
    } finally {
      this.platform.releaseLock(fd);
    }
  }

  public async uninstall(purgeData: boolean): Promise<string[]> {
    if (this.platform.isDev()) {
      throw new AppError(
        'UNINSTALL_FAILED',
        'Nazzel is running from a development environment. Cannot uninstall source code.',
      );
    }

    const fd = this.platform.acquireLock();

    try {
      return this.platform.scheduleUninstallAndPurge(purgeData);
    } finally {
      this.platform.releaseLock(fd);
    }
  }
}
