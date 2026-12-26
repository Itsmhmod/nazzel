export type UpdateJournalState = 'STAGING' | 'SWAPPING' | 'VERIFYING';

export interface UpdateJournal {
  state: UpdateJournalState;
  targetVersion: string;
  tempExePath: string;
  startedAt: string;
}

export interface ILifecyclePlatform {
  getExePath(): string;
  isDev(): boolean;
  getPlatformArch(): { platform: string; arch: string };
  getTempExePath(platform: string): string;

  // Locks
  acquireLock(): number;
  releaseLock(fd: number): void;
  clearStaleLock(): string | null;

  // Updates & Transactional Journal
  replaceExecutable(tmpExePath: string): Promise<void>;
  verifyExecutable(exePath: string, expectedVersion: string): boolean;
  rollbackExecutable(): void;
  cleanupBackupExecutable(): void;
  writeUpdateJournal?(journal: UpdateJournal): void;
  readUpdateJournal?(): UpdateJournal | null;
  clearUpdateJournal?(): void;
  recoverInterruptedUpdate?(): string | null;

  // Uninstall
  scheduleUninstallAndPurge(purgeData: boolean): string[];
}
