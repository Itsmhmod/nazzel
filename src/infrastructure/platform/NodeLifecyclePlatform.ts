import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { spawn, spawnSync } from 'child_process';
import envPaths from 'env-paths';
import { AppError } from '@nazzel/domain/errors.js';
import type {
  ILifecyclePlatform,
  UpdateJournal,
} from '../../application/interfaces/ILifecyclePlatform.js';

export class NodeLifecyclePlatform implements ILifecyclePlatform {
  private readonly isDevelopment: boolean;
  private readonly exePath: string;
  private readonly lockPath: string;
  private readonly journalPath: string;

  constructor() {
    this.exePath = process.execPath;
    const basename = path.basename(this.exePath).toLowerCase();
    this.isDevelopment =
      basename.includes('node') ||
      basename.includes('tsx') ||
      this.exePath.includes('node_modules');
    const paths = envPaths('nazzel', { suffix: '' });
    this.lockPath = path.join(paths.data, 'update.lock');
    this.journalPath = path.join(paths.data, 'update-journal.json');
    if (!fs.existsSync(paths.data)) {
      fs.mkdirSync(paths.data, { recursive: true });
    }
  }

  getExePath(): string {
    return this.exePath;
  }

  isDev(): boolean {
    return this.isDevelopment;
  }

  getPlatformArch(): { platform: string; arch: string } {
    let platform = os.platform() as string;
    let arch = os.arch();

    if (platform === 'win32') {
      platform = 'windows';
    }
    if (arch === 'x64') {
      arch = 'x64';
    }
    if (arch === 'arm64') {
      arch = 'arm64';
    }

    return { platform, arch };
  }

  getTempExePath(platform: string): string {
    return path.join(
      os.tmpdir(),
      `nazzel-temp-${Date.now()}${platform === 'windows' ? '.exe' : ''}`,
    );
  }

  acquireLock(): number {
    try {
      const fd = fs.openSync(
        this.lockPath,
        fs.constants.O_CREAT | fs.constants.O_EXCL | fs.constants.O_WRONLY,
      );
      fs.writeSync(fd, process.pid.toString());
      return fd;
    } catch (e: any) {
      if (e.code === 'EEXIST') {
        throw new AppError(
          'UPDATE_FAILED',
          'Another update or lifecycle operation is currently in progress. Stale lock? Run repair to clear.',
        );
      }
      throw new AppError('UPDATE_FAILED', `Failed to acquire lock: ${e.message}`);
    }
  }

  releaseLock(fd: number): void {
    try {
      fs.closeSync(fd);
      fs.unlinkSync(this.lockPath);
    } catch {
      // Ignore cleanup errors
    }
  }

  clearStaleLock(): string | null {
    let isRunning = true; // Assume active by default
    try {
      if (fs.existsSync(this.lockPath)) {
        const lockContent = fs.readFileSync(this.lockPath, 'utf8').trim();
        const pid = parseInt(lockContent, 10);
        if (!isNaN(pid)) {
          isRunning = false;
          try {
            process.kill(pid, 0);
            isRunning = true;
          } catch (killErr: any) {
            if (killErr.code === 'EPERM') {
              isRunning = true;
            }
          }
        } else {
          // If empty or invalid, assume it crashed during creation (stale)
          isRunning = false;
        }
      } else {
        // File doesn't exist? Race condition, try to lock again.
        isRunning = false;
      }
    } catch {
      // If we can't read it or parse it, assume it's active to be safe
    }

    if (isRunning) {
      return null;
    }

    try {
      if (fs.existsSync(this.lockPath)) {
        fs.unlinkSync(this.lockPath);
      }
      return 'Cleared stale lock file.';
    } catch {
      throw new AppError('UPDATE_FAILED', 'Failed to remove stale lock file.');
    }
  }

  async replaceExecutable(tmpExePath: string): Promise<void> {
    const backupExe = this.exePath + '.old';
    if (this.getPlatformArch().platform !== 'windows') {
      fs.chmodSync(tmpExePath, 0o755);
    }

    // Safe atomic replacement
    if (fs.existsSync(backupExe)) {
      try {
        fs.unlinkSync(backupExe);
      } catch {
        /* might be locked on windows */
      }
    }

    fs.renameSync(this.exePath, backupExe);
    try {
      try {
        fs.renameSync(tmpExePath, this.exePath);
      } catch (renameErr: any) {
        if (renameErr.code === 'EXDEV') {
          fs.copyFileSync(tmpExePath, this.exePath);
          fs.unlinkSync(tmpExePath);
        } else {
          throw renameErr;
        }
      }
    } catch (err) {
      // Rollback on rename failure
      fs.renameSync(backupExe, this.exePath);
      throw err;
    }
  }

  verifyExecutable(exePath: string, expectedVersion: string): boolean {
    const result = spawnSync(exePath, ['--version'], { encoding: 'utf8' });
    return result.status === 0 && result.stdout.includes(expectedVersion);
  }

  rollbackExecutable(): void {
    const backupExe = this.exePath + '.old';
    try {
      if (fs.existsSync(this.exePath)) {
        fs.unlinkSync(this.exePath);
      }
      fs.renameSync(backupExe, this.exePath);
    } catch {
      // best effort rollback
    }
  }

  cleanupBackupExecutable(): void {
    const backupExe = this.exePath + '.old';
    try {
      if (fs.existsSync(backupExe)) {
        fs.unlinkSync(backupExe);
      }
    } catch {
      /* ignore */
    }
  }

  writeUpdateJournal(journal: UpdateJournal): void {
    const tmpJournal = `${this.journalPath}.tmp`;
    fs.writeFileSync(tmpJournal, JSON.stringify(journal, null, 2), 'utf8');
    fs.renameSync(tmpJournal, this.journalPath);
  }

  readUpdateJournal(): UpdateJournal | null {
    try {
      if (!fs.existsSync(this.journalPath)) {
        return null;
      }
      const raw = fs.readFileSync(this.journalPath, 'utf8');
      return JSON.parse(raw) as UpdateJournal;
    } catch {
      return null;
    }
  }

  clearUpdateJournal(): void {
    try {
      if (fs.existsSync(this.journalPath)) {
        fs.unlinkSync(this.journalPath);
      }
    } catch {
      /* ignore */
    }
  }

  recoverInterruptedUpdate(): string | null {
    const journal = this.readUpdateJournal();
    if (!journal) {
      return null;
    }

    const actions: string[] = [];

    if (journal.tempExePath && fs.existsSync(journal.tempExePath)) {
      try {
        fs.unlinkSync(journal.tempExePath);
        actions.push('removed orphaned staging binary');
      } catch {
        /* ignore */
      }
    }

    const backupExe = this.exePath + '.old';
    if (!this.isDevelopment && !fs.existsSync(this.exePath) && fs.existsSync(backupExe)) {
      try {
        fs.renameSync(backupExe, this.exePath);
        actions.push('restored backup executable');
      } catch {
        /* ignore */
      }
    }

    this.clearUpdateJournal();
    const detail = actions.length > 0 ? ` (${actions.join(', ')})` : '';
    return `Recovered interrupted update to ${journal.targetVersion} from state ${journal.state}${detail}.`;
  }

  scheduleUninstallAndPurge(purgeData: boolean): string[] {
    const actions: string[] = [];
    const { platform } = this.getPlatformArch();

    if (platform === 'windows') {
      const escapePs = (p: string) => p.replace(/'/g, "''");
      const scriptPath = path.join(os.tmpdir(), `nazzel-uninstall-${Date.now()}.ps1`);
      const escapedExe = escapePs(this.exePath);
      let scriptContent = `Start-Sleep -Seconds 2; Remove-Item -Force -Path '${escapedExe}';`;

      // Remove from PATH if requested or default
      const binDir = escapePs(path.dirname(this.exePath));
      scriptContent += `
      $UserPath = [Environment]::GetEnvironmentVariable('PATH', 'User');
      if ($UserPath -match [regex]::Escape('${binDir}')) {
          $NewPath = ($UserPath -split ';' | Where-Object { $_ -ne '${binDir}' }) -join ';';
          [Environment]::SetEnvironmentVariable('PATH', $NewPath, 'User');
      }`;

      if (purgeData) {
        const paths = envPaths('nazzel', { suffix: '' });
        scriptContent += `
        Remove-Item -Recurse -Force -Path '${escapePs(paths.data)}' -ErrorAction SilentlyContinue;
        Remove-Item -Recurse -Force -Path '${escapePs(paths.config)}' -ErrorAction SilentlyContinue;
        Remove-Item -Recurse -Force -Path '${escapePs(paths.cache)}' -ErrorAction SilentlyContinue;
        `;
        actions.push('Purged application data, configuration, history, and dependencies.');
      }

      fs.writeFileSync(scriptPath, scriptContent);
      const child = spawn(
        'powershell',
        ['-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', scriptPath],
        { detached: true, stdio: 'ignore' },
      );
      child.unref();
      actions.push('Scheduled executable deletion and PATH cleanup (will complete after exit).');
    } else {
      // macOS/Linux
      fs.unlinkSync(this.exePath);
      actions.push('Removed Nazzel executable.');

      if (purgeData) {
        const paths = envPaths('nazzel', { suffix: '' });
        fs.rmSync(paths.data, { recursive: true, force: true });
        fs.rmSync(paths.config, { recursive: true, force: true });
        fs.rmSync(paths.cache, { recursive: true, force: true });
        actions.push('Purged application data, configuration, history, and dependencies.');
      }
      actions.push(
        'Note: You may need to manually remove ~/.local/bin from your PATH if you added it only for Nazzel.',
      );
    }

    return actions;
  }
}
