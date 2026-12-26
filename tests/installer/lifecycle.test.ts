import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as fs from 'fs';
import * as child_process from 'child_process';
import { LifecycleManager } from '../../src/application/LifecycleManager.js';
import { DependencyManager } from '../../src/infrastructure/dependencies/DependencyManager.js';
import { NAZZEL_VERSION } from '../../src/shared/version.js';

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  return {
    ...actual,
    existsSync: vi.fn(),
    mkdirSync: vi.fn(),
    openSync: vi.fn(),
    closeSync: vi.fn(),
    unlinkSync: vi.fn(),
    renameSync: vi.fn(),
    chmodSync: vi.fn(),
    rmSync: vi.fn(),
    writeFileSync: vi.fn(),
    readFileSync: vi.fn(),
    writeSync: vi.fn(),
  };
});

vi.mock('child_process', () => ({
  spawnSync: vi.fn(),
}));

vi.mock('../../src/infrastructure/dependencies/GithubReleaseProvider.js', () => ({
  GithubReleaseProvider: {
    getLatestRelease: vi.fn(),
    getReleaseByTag: vi.fn(),
    downloadChecksums: vi.fn(),
  },
}));

vi.mock('../../src/infrastructure/dependencies/Downloader.js', () => ({
  Downloader: {
    downloadFile: vi.fn(),
  },
}));

describe('LifecycleManager', () => {
  const mockPlatform = {
    acquireLock: vi.fn().mockReturnValue(true),
    releaseLock: vi.fn(),
    getTempExePath: vi.fn().mockReturnValue('/mock/temp.exe'),
    replaceExecutable: vi.fn(),
    getExePath: vi.fn().mockReturnValue('/mock/exe.exe'),
    verifyExecutable: vi.fn().mockReturnValue(true),
    rollbackExecutable: vi.fn(),
    relaunchAfterUpdate: vi.fn(),
    getBinaryMetadata: vi.fn().mockReturnValue({ path: '/mock/path', isDev: false }),
    replaceBinaryAndRestart: vi.fn(),
    scheduleBinaryRemoval: vi.fn(),
    getProcessInfo: vi.fn(),
    isDev: vi.fn().mockReturnValue(false),
    getPlatformArch: vi.fn().mockReturnValue({ platform: 'windows', arch: 'x64' }),
    cleanupBackupExecutable: vi.fn(),
    clearStaleLock: vi.fn().mockReturnValue('Cleared stale lock file.'),
  };
  const mockDownloader = { downloadFile: vi.fn() };
  const mockReleaseProvider = {
    getLatestRelease: vi.fn(),
    getReleaseByTag: vi.fn(),
    downloadChecksums: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (fs.openSync as any).mockReturnValue(99);
    vi.spyOn(fs, 'writeSync').mockReturnValue(0 as any);
  });

  it('compares versions correctly in checkUpdate', async () => {
    vi.mocked(mockReleaseProvider.getLatestRelease).mockResolvedValue({
      tag_name: 'v999.0.0',
      assets: [],
      prerelease: false,
      draft: false,
    });

    const m = new LifecycleManager(
      mockPlatform as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );
    const result = await m.checkUpdate();
    expect(result.currentVersion).toBe(NAZZEL_VERSION);
    expect(result.latestVersion).toBe('999.0.0');
    expect(result.hasUpdate).toBe(true);
  });

  it('aborts update if in dev mode', async () => {
    mockPlatform.isDev.mockReturnValueOnce(true);
    const m = new LifecycleManager(
      mockPlatform as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );
    await expect(m.update()).rejects.toThrow('Cannot self-update source code');
  });

  it('aborts update if no update available', async () => {
    vi.mocked(mockReleaseProvider.getLatestRelease).mockResolvedValue({
      tag_name: 'v' + NAZZEL_VERSION,
      assets: [],
      prerelease: false,
      draft: false,
    });
    const m = new LifecycleManager(
      mockPlatform as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );
    const result = await m.update();
    expect(result).toMatch(/Already up to date/);
  });

  it('performs atomic swap on update', async () => {
    const latestVersion = '999.0.0';
    const m = new LifecycleManager(
      mockPlatform as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );
    const { platform, arch } = mockPlatform.getPlatformArch();
    const assetName = `nazzel-${latestVersion}-${platform}-${arch}${platform === 'windows' ? '.exe' : ''}`;

    vi.mocked(mockReleaseProvider.getLatestRelease).mockResolvedValue({
      tag_name: 'v' + latestVersion,
      assets: [{ name: assetName, browser_download_url: 'http://example.com' }],
      prerelease: false,
      draft: false,
    });

    vi.mocked(mockReleaseProvider.downloadChecksums).mockResolvedValue({
      [assetName]: 'fakehash',
    });

    vi.mocked(child_process.spawnSync).mockReturnValue({
      status: 0,
      stdout: latestVersion,
    } as any);

    const result = await m.update();
    expect(result).toBe(`Updated to Nazzel ${latestVersion}`);

    // Verify atomic rename steps
    expect(mockPlatform.replaceExecutable).toHaveBeenCalledWith(
      expect.stringContaining('mock/temp.exe'),
    );
  });

  it('repairs dependencies successfully', async () => {
    const m = new LifecycleManager(
      mockPlatform as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );

    const depManager = {
      installMissing: vi.fn().mockResolvedValue(true),
    } as unknown as DependencyManager;

    const result = await m.repair(depManager);
    expect(depManager.installMissing).toHaveBeenCalled();
    expect(result).toContain('Verified managed dependencies (yt-dlp, ffmpeg, ffprobe, deno).');
  });

  it('recovers interrupted update journal during repair', async () => {
    const platformWithJournal = {
      ...mockPlatform,
      recoverInterruptedUpdate: vi
        .fn()
        .mockReturnValue(
          'Recovered interrupted update to 0.2.0 from state SWAPPING (restored backup executable).',
        ),
    };
    const m = new LifecycleManager(
      platformWithJournal as any,
      mockReleaseProvider as any,
      mockDownloader as any,
    );
    const depManager = {
      installMissing: vi.fn().mockResolvedValue(true),
    } as unknown as DependencyManager;

    const result = await m.repair(depManager);
    expect(platformWithJournal.recoverInterruptedUpdate).toHaveBeenCalled();
    expect(result).toContain(
      'Recovered interrupted update to 0.2.0 from state SWAPPING (restored backup executable).',
    );
  });

  describe('repair locks', () => {
    it('succeeds normally with no lock', async () => {
      const m = new LifecycleManager(
        mockPlatform as any,
        mockReleaseProvider as any,
        mockDownloader as any,
      );
      const depManager = { installMissing: vi.fn().mockResolvedValue(true) } as any;
      (fs.openSync as any).mockReturnValue(99);
      const res = await m.repair(depManager);
      expect(res).toContain('Verified managed dependencies (yt-dlp, ffmpeg, ffprobe, deno).');
    });

    it('removes a stale lock', async () => {
      const m = new LifecycleManager(
        mockPlatform as any,
        mockReleaseProvider as any,
        mockDownloader as any,
      );
      const depManager = { installMissing: vi.fn().mockResolvedValue(true) } as any;
      mockPlatform.acquireLock.mockImplementationOnce(() => {
        const err: any = new Error('Stale lock?');
        err.code = 'UPDATE_FAILED';
        throw err;
      });
      mockPlatform.acquireLock.mockImplementationOnce(() => 99);

      const res = await m.repair(depManager);
      expect(res).toContain('Cleared stale lock file.');
      expect(mockPlatform.releaseLock).toHaveBeenCalled();
    });

    it('does not remove an active lock', async () => {
      const m = new LifecycleManager(
        mockPlatform as any,
        mockReleaseProvider as any,
        mockDownloader as any,
      );
      const depManager = { installMissing: vi.fn().mockResolvedValue(true) } as any;
      mockPlatform.acquireLock.mockImplementationOnce(() => {
        const err: any = new Error(
          'Another update or lifecycle operation is currently in progress',
        );
        err.code = 'UPDATE_FAILED';
        throw err;
      });

      await expect(m.repair(depManager)).rejects.toThrow(
        'Another update or lifecycle operation is currently in progress',
      );
      expect(mockPlatform.releaseLock).not.toHaveBeenCalled();
    });
  });
});
