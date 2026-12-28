import { NodeFileSystem } from '@nazzel/infrastructure/filesystem/NodeFileSystem.js';
import { ProcessRunner } from '@nazzel/infrastructure/process/ProcessRunner.js';
import { ConfigManager } from '@nazzel/application/ConfigManager.js';
import { CONFIG_FILE_PATH } from '@nazzel/config/defaults.js';
import { DependencyManager } from '@nazzel/infrastructure/dependencies/DependencyManager.js';
import { YtDlpEngine } from '@nazzel/infrastructure/ytdlp/YtDlpEngine.js';
import { AppEventBus } from '@nazzel/application/AppEventBus.js';
import { QueueManager } from '@nazzel/application/QueueManager.js';
import { HistoryManager } from '@nazzel/application/HistoryManager.js';
import { RecoveryManager } from '@nazzel/application/RecoveryManager.js';
import { DownloadOrchestrator } from '@nazzel/application/DownloadOrchestrator.js';
import { FfprobeRunner } from '@nazzel/infrastructure/ffmpeg/FfprobeRunner.js';
import { ClipboardReader } from '@nazzel/infrastructure/clipboard/ClipboardReader.js';
import { DiagnosticsRunner } from '@nazzel/application/DiagnosticsRunner.js';

export type CompositionRoot = Awaited<ReturnType<typeof createCompositionRoot>>;

export async function createCompositionRoot(configPath?: string) {
  const fileSystem = new NodeFileSystem();
  const processRunner = new ProcessRunner();

  // 1. Config
  const configManager = new ConfigManager(fileSystem, configPath);
  const config = await configManager.load();

  // 2. Dependencies (resolved lazily on first use so fast commands like history/config don't spawn 20+ subprocesses,
  // and so in-TUI repair immediately takes effect without restarting)
  const depManager = new DependencyManager(processRunner, fileSystem, config);

  const resolveBinOrNull =
    (name: 'yt-dlp' | 'ffmpeg' | 'ffprobe') => async (): Promise<string | null> => {
      try {
        return await depManager.getBinaryPath(name);
      } catch {
        return null;
      }
    };

  const resolveJsRuntime = async (): Promise<string | null> => {
    try {
      return await depManager.getBinaryPath('deno');
    } catch {
      try {
        return await depManager.getBinaryPath('node');
      } catch {
        return null;
      }
    }
  };

  const ffprobeRunner = new FfprobeRunner(processRunner, resolveBinOrNull('ffprobe'));
  const ytDlpEngine = new YtDlpEngine(
    processRunner,
    resolveBinOrNull('yt-dlp'),
    ffprobeRunner,
    resolveJsRuntime,
    resolveBinOrNull('ffmpeg'),
  );

  // 3. App Layer
  const eventBus = new AppEventBus();
  const queueManager = new QueueManager(config.concurrency || 1);
  const historyManager = new HistoryManager(fileSystem, config.historyFile);
  const recoveryManager = new RecoveryManager();

  const orchestrator = new DownloadOrchestrator(
    eventBus,
    ytDlpEngine,
    queueManager,
    recoveryManager,
    historyManager,
    configManager,
    depManager,
    fileSystem,
  );

  const diagnosticsRunner = new DiagnosticsRunner(
    depManager,
    fileSystem,
    configManager,
    configPath || CONFIG_FILE_PATH,
    config.historyFile,
    ytDlpEngine,
  );

  const { NodeLifecyclePlatform } =
    await import('@nazzel/infrastructure/platform/NodeLifecyclePlatform.js');
  const { GithubReleaseProvider } =
    await import('@nazzel/infrastructure/dependencies/GithubReleaseProvider.js');
  const { Downloader } = await import('@nazzel/infrastructure/dependencies/Downloader.js');
  const { LifecycleManager } = await import('@nazzel/application/LifecycleManager.js');

  const lifecyclePlatform = new NodeLifecyclePlatform();
  // GithubReleaseProvider and Downloader are static in their current implementation
  // We need to wrap them in an instance or just use them if we refactored them to be instances.
  // Wait, GithubReleaseProvider is purely static! Downloader is purely static!
  // I need to change them or adapt them. I'll just pass a wrapper object.
  const releaseProviderWrapper = {
    getLatestRelease: (repo: string) => GithubReleaseProvider.getLatestRelease(repo),
    getReleaseByTag: (repo: string, tag: string) =>
      GithubReleaseProvider.getReleaseByTag(repo, tag),
    downloadChecksums: (url: string) => GithubReleaseProvider.downloadChecksums(url),
  };

  const downloaderWrapper = new Downloader();

  const lifecycleManager = new LifecycleManager(
    lifecyclePlatform,
    releaseProviderWrapper,
    downloaderWrapper,
  );

  const clipboard = new ClipboardReader();

  return {
    orchestrator,
    eventBus,
    configManager,
    historyManager,
    diagnosticsRunner,
    depManager,
    queueManager,
    lifecycleManager,
    clipboard,
  };
}
