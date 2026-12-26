export interface DownloadOptions {
  url: string;
  destination: string;
  expectedSha256?: string | undefined;
  timeoutMs?: number | undefined;
  inactivityTimeoutMs?: number | undefined;
  maxRetries?: number | undefined;
  retryDelayMs?: number | undefined;
  signal?: AbortSignal | undefined;
  allowInsecureHttp?: boolean | undefined;
  onProgress?: ((downloaded: number, total: number) => void) | undefined;
}

export interface IArtifactDownloader {
  downloadFile(options: DownloadOptions): Promise<void>;
}
