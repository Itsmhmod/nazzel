export interface IReleaseAsset {
  name: string;
  browser_download_url: string;
}

export interface IReleaseInfo {
  tag_name: string;
  assets: IReleaseAsset[];
}

export interface IReleaseProvider {
  getLatestRelease(repo: string): Promise<IReleaseInfo>;
  getReleaseByTag(repo: string, tag: string): Promise<IReleaseInfo>;
  downloadChecksums(url: string): Promise<Record<string, string>>;
}
