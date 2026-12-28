import * as http from 'http';
import * as os from 'os';
import * as path from 'path';
import * as fsp from 'fs/promises';
import * as crypto from 'crypto';
import { spawn, execFile } from 'child_process';
import type { CompositionRoot } from './CompositionRoot.js';
import type { AppEvent } from '@nazzel/domain/events.js';
import type { IDownloadRequest, DependencyName } from '@nazzel/domain/types.js';
import { NAZZEL_VERSION } from '@nazzel/shared/version.js';
import { ProcessRunner } from '@nazzel/infrastructure/process/ProcessRunner.js';
import { FfprobeRunner } from '@nazzel/infrastructure/ffmpeg/FfprobeRunner.js';
import { Downloader } from '@nazzel/infrastructure/dependencies/Downloader.js';
import {
  MediaToolsService,
  type MediaToolOperation,
} from '@nazzel/infrastructure/ffmpeg/MediaToolsService.js';
import { renderDesktopAppHtml } from './uiHtml.js';
import { NAZZEL_FAVICON_SVG, NAZZEL_WEB_MANIFEST } from './brandIcon.js';

export interface DesktopJob {
  downloadId: string;
  url: string;
  title: string;
  thumbnail?: string | undefined;
  formatId: string;
  audioOnly: boolean;
  proOpts: Partial<IDownloadRequest>;
  status:
    | 'queued'
    | 'downloading'
    | 'merging'
    | 'verifying'
    | 'paused'
    | 'completed'
    | 'failed'
    | 'cancelled';
  percent: number;
  speed: string | null;
  speedMbps: number;
  speedHistory: number[];
  eta: number | null;
  downloaded: number;
  total: number | null;
  filePath?: string;
  fileSize?: number;
  duration?: number | null;
  verified?: boolean;
  errorMessage?: string;
  createdAt: string;
}

export interface DesktopServerHandle {
  url: string;
  port: number;
  token: string;
  close: () => Promise<void>;
}

function parseSpeedToMbps(speedStr: string | null): number {
  if (!speedStr) {
    return 0;
  }
  const match = speedStr.trim().match(/([\d.]+)\s*(Ki?B|Mi?B|Gi?B|B)\/s/i);
  if (!match) {
    return 0;
  }
  const value = parseFloat(match[1]!);
  const unit = match[2]!.toLowerCase();
  if (!Number.isFinite(value)) {
    return 0;
  }
  if (unit.startsWith('g')) {
    return value * 1024;
  }
  if (unit.startsWith('m')) {
    return value;
  }
  if (unit.startsWith('k')) {
    return value / 1024;
  }
  return value / (1024 * 1024);
}

function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalSize = 0;
    const MAX_BODY = 1024 * 1024;

    req.on('data', (chunk: Buffer) => {
      totalSize += chunk.length;
      if (totalSize > MAX_BODY) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>);
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: http.ServerResponse, statusCode: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function openPathInExplorer(targetPath: string): boolean {
  if (!targetPath || typeof targetPath !== 'string') {
    return false;
  }
  try {
    const resolved = path.resolve(targetPath);
    if (process.platform === 'win32') {
      const child = spawn('explorer.exe', [`/select,${resolved}`], {
        detached: true,
        stdio: 'ignore',
      });
      child.unref();
      return true;
    }
    if (process.platform === 'darwin') {
      const child = spawn('open', ['-R', resolved], { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    }
    const child = spawn('xdg-open', [path.dirname(resolved)], { detached: true, stdio: 'ignore' });
    child.unref();
    return true;
  } catch {
    return false;
  }
}

function openFileDirectly(targetPath: string): boolean {
  if (!targetPath || typeof targetPath !== 'string') {
    return false;
  }
  try {
    const resolved = path.resolve(targetPath);
    if (process.platform === 'win32') {
      const child = spawn('cmd.exe', ['/c', 'start', '', resolved], {
        detached: true,
        stdio: 'ignore',
      });
      child.unref();
      return true;
    }
    if (process.platform === 'darwin') {
      const child = spawn('open', [resolved], { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    }
    const child = spawn('xdg-open', [resolved], { detached: true, stdio: 'ignore' });
    child.unref();
    return true;
  } catch {
    return false;
  }
}

function pickFolderNative(): Promise<string | null> {
  return new Promise((resolve) => {
    if (process.platform === 'win32') {
      const psScript = `
        Add-Type -AssemblyName System.Windows.Forms
        $f = New-Object System.Windows.Forms.OpenFileDialog
        $f.Title = 'Select Nazzel Download Folder'
        $f.ValidateNames = $false
        $f.CheckFileExists = $false
        $f.CheckPathExists = $true
        $f.FileName = 'Select Folder'
        if ($f.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
          Write-Output ([System.IO.Path]::GetDirectoryName($f.FileName))
        }
      `;
      execFile(
        'powershell.exe',
        ['-NoProfile', '-STA', '-Command', psScript],
        { timeout: 120_000 },
        (err, stdout) => {
          if (err) {
            resolve(null);
            return;
          }
          const picked = stdout.trim();
          resolve(picked.length > 0 ? picked : null);
        },
      );
      return;
    }

    if (process.platform === 'darwin') {
      execFile(
        'osascript',
        ['-e', 'POSIX path of (choose folder with prompt "Select Nazzel Download Folder")'],
        (err, stdout) => {
          resolve(err ? null : stdout.trim() || null);
        },
      );
      return;
    }

    execFile('zenity', ['--file-selection', '--directory'], (err, stdout) => {
      resolve(err ? null : stdout.trim() || null);
    });
  });
}

function pickFileNative(): Promise<string | null> {
  return new Promise((resolve) => {
    if (process.platform === 'win32') {
      const psScript = `
        Add-Type -AssemblyName System.Windows.Forms
        $f = New-Object System.Windows.Forms.OpenFileDialog
        $f.Title = 'Select Video or Audio File'
        $f.Filter = 'Media Files|*.mp4;*.mkv;*.webm;*.mov;*.avi;*.mp3;*.m4a;*.wav;*.flac;*.ogg|All Files|*.*'
        if ($f.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
          Write-Output $f.FileName
        }
      `;
      execFile(
        'powershell.exe',
        ['-NoProfile', '-STA', '-Command', psScript],
        { timeout: 120_000 },
        (err, stdout) => {
          if (err) {
            resolve(null);
            return;
          }
          const picked = stdout.trim();
          resolve(picked.length > 0 ? picked : null);
        },
      );
      return;
    }
    if (process.platform === 'darwin') {
      execFile('osascript', ['-e', 'POSIX path of (choose file)'], (err, stdout) => {
        resolve(err ? null : stdout.trim() || null);
      });
      return;
    }
    execFile('zenity', ['--file-selection'], (err, stdout) => {
      resolve(err ? null : stdout.trim() || null);
    });
  });
}

function openDirectoryDirectly(dirPath: string): boolean {
  if (!dirPath || typeof dirPath !== 'string') {
    return false;
  }
  try {
    const resolved = path.resolve(dirPath);
    if (process.platform === 'win32') {
      const child = spawn('explorer.exe', [resolved], { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    }
    if (process.platform === 'darwin') {
      const child = spawn('open', [resolved], { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    }
    const child = spawn('xdg-open', [resolved], { detached: true, stdio: 'ignore' });
    child.unref();
    return true;
  } catch {
    return false;
  }
}

async function fetchQuickPreview(
  url: string,
): Promise<{ title: string; uploader?: string; thumbnail?: string; platform: string } | null> {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    let oembedUrl: string | null = null;
    let platform = 'Media';

    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      platform =
        url.includes('list=') || url.includes('/playlist') ? 'YouTube Playlist' : 'YouTube';
      oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    } else if (host.includes('tiktok.com')) {
      platform = 'TikTok';
      oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`;
    } else if (host.includes('vimeo.com')) {
      platform = 'Vimeo';
      oembedUrl = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`;
    } else if (host.includes('soundcloud.com')) {
      platform = 'SoundCloud';
      oembedUrl = `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(url)}`;
    }

    if (!oembedUrl) {
      return null;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    try {
      const res = await fetch(oembedUrl, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Nazzel/1.0' },
      });
      if (!res.ok) {
        return null;
      }
      const data = (await res.json()) as Record<string, unknown>;
      const title = typeof data['title'] === 'string' ? data['title'] : '';
      if (!title) {
        return null;
      }
      const uploader = typeof data['author_name'] === 'string' ? data['author_name'] : undefined;
      const thumbnail =
        typeof data['thumbnail_url'] === 'string' ? data['thumbnail_url'] : undefined;
      return {
        title,
        ...(uploader ? { uploader } : {}),
        ...(thumbnail ? { thumbnail } : {}),
        platform,
      };
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return null;
  }
}

function createDesktopShortcut(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (process.platform !== 'win32') {
      reject(new Error('Desktop shortcut creation is currently supported on Windows'));
      return;
    }
    const workDir = process.cwd().replace(/'/g, "''");
    const psScript = `
      Add-Type -AssemblyName System.Drawing
      $appData = Join-Path $env:LOCALAPPDATA 'Nazzel'
      if (!(Test-Path $appData)) { New-Item -ItemType Directory -Path $appData -Force | Out-Null }
      $icoPath = Join-Path $appData 'nazzel.ico'
      try {
        $bmp = New-Object System.Drawing.Bitmap 64, 64
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.SmoothingMode = 'AntiAlias'
        $g.Clear([System.Drawing.Color]::Transparent)
        $bgBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 14, 14, 18))
        $g.FillRectangle($bgBrush, 4, 4, 56, 56)
        $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::White), 5
        $pen.StartCap = 'Round'; $pen.EndCap = 'Round'
        $g.DrawLine($pen, 32, 16, 32, 38)
        $g.DrawLine($pen, 22, 30, 32, 40)
        $g.DrawLine($pen, 42, 30, 32, 40)
        $g.DrawLine($pen, 18, 48, 46, 48)
        $dotBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
        $g.FillEllipse($dotBrush, 44, 12, 9, 9)
        $hIcon = $bmp.GetHicon()
        $icon = [System.Drawing.Icon]::FromHandle($hIcon)
        $fs = [System.IO.File]::OpenWrite($icoPath)
        $icon.Save($fs)
        $fs.Close()
        $g.Dispose(); $bmp.Dispose()
      } catch {}

      $ws = New-Object -ComObject WScript.Shell
      $desktop = [Environment]::GetFolderPath('Desktop')
      $lnkPath = Join-Path $desktop 'Nazzel.lnk'
      $s = $ws.CreateShortcut($lnkPath)
      $electronExe = Join-Path '${workDir}' 'node_modules\\electron\\dist\\electron.exe'
      $electronMain = Join-Path '${workDir}' 'electron\\main.cjs'
      $s.TargetPath = $electronExe
      $s.Arguments = ('"' + $electronMain + '"')
      $s.WindowStyle = 1
      $s.WorkingDirectory = '${workDir}'
      $s.Description = 'Nazzel Media Downloader'
      if (Test-Path $icoPath) { $s.IconLocation = "$icoPath,0" }
      $s.Save()
      Write-Output $lnkPath
    `;
    execFile('powershell.exe', ['-NoProfile', '-Command', psScript], (err, stdout, stderr) => {
      if (err) {
        reject(new Error(stderr || err.message));
        return;
      }
      resolve(stdout.trim());
    });
  });
}

function srtToCleanTranscript(srt: string): string {
  const lines = srt.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let prev = '';
  for (const raw of lines) {
    const line = raw
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .trim();
    if (!line || /^\d+$/.test(line) || /-->/.test(line)) {
      continue;
    }
    if (line !== prev) {
      out.push(line);
      prev = line;
    }
  }
  return out
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function executePowerAction(action: 'sleep' | 'shutdown'): void {
  try {
    if (process.platform === 'win32') {
      if (action === 'shutdown') {
        const c = spawn('shutdown.exe', ['/s', '/t', '30', '/c', 'Nazzel: Queue completed'], {
          detached: true,
          stdio: 'ignore',
        });
        c.unref();
      } else {
        const c = spawn('rundll32.exe', ['powrprof.dll,SetSuspendState', '0,1,0'], {
          detached: true,
          stdio: 'ignore',
        });
        c.unref();
      }
    } else if (process.platform === 'darwin') {
      const arg = action === 'shutdown' ? 'shut down' : 'sleep';
      const c = spawn('osascript', ['-e', `tell application "System Events" to ${arg}`], {
        detached: true,
        stdio: 'ignore',
      });
      c.unref();
    } else {
      const cmd = action === 'shutdown' ? 'poweroff' : 'suspend';
      const c = spawn('systemctl', [cmd], { detached: true, stdio: 'ignore' });
      c.unref();
    }
  } catch {
    // Ignore OS power action errors gracefully
  }
}

function sanitizeFolderName(name: string): string {
  return name
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/\.+$/g, '')
    .trim()
    .slice(0, 80);
}

function extractProDownloadOptions(body: Record<string, unknown>): Partial<IDownloadRequest> {
  const opts: Record<string, unknown> = {};

  if (
    typeof body['audioFormat'] === 'string' &&
    ['mp3', 'm4a', 'flac', 'wav', 'opus'].includes(body['audioFormat'])
  ) {
    opts['audioFormat'] = body['audioFormat'];
  }
  if (
    typeof body['containerFormat'] === 'string' &&
    ['mp4', 'mkv', 'webm'].includes(body['containerFormat'])
  ) {
    opts['containerFormat'] = body['containerFormat'];
  }
  if (body['embedSubtitles'] === true) {
    opts['embedSubtitles'] = true;
  }
  if (body['saveSubtitlesFile'] === true) {
    opts['saveSubtitlesFile'] = true;
  }
  if (typeof body['subtitleLangs'] === 'string' && body['subtitleLangs'].trim()) {
    opts['subtitleLangs'] = body['subtitleLangs'].trim();
  }
  if (body['embedMetadata'] === true) {
    opts['embedMetadata'] = true;
  }
  if (body['sponsorBlock'] === true) {
    opts['sponsorBlock'] = true;
  }
  if (body['splitChapters'] === true) {
    opts['splitChapters'] = true;
  }
  if (typeof body['clipStart'] === 'string' && body['clipStart'].trim()) {
    opts['clipStart'] = body['clipStart'].trim();
  }
  if (typeof body['clipEnd'] === 'string' && body['clipEnd'].trim()) {
    opts['clipEnd'] = body['clipEnd'].trim();
  }
  if (
    typeof body['cookiesFromBrowser'] === 'string' &&
    ['chrome', 'edge', 'firefox'].includes(body['cookiesFromBrowser'])
  ) {
    opts['cookiesFromBrowser'] = body['cookiesFromBrowser'];
  }
  if (typeof body['rateLimit'] === 'string' && body['rateLimit'].trim()) {
    opts['rateLimit'] = body['rateLimit'].trim();
  }
  if (typeof body['proxy'] === 'string' && body['proxy'].trim()) {
    opts['proxy'] = body['proxy'].trim();
  }
  if (typeof body['outputDir'] === 'string' && body['outputDir'].trim()) {
    opts['outputDir'] = body['outputDir'].trim();
  }
  if (typeof body['filenamePrefix'] === 'string' && body['filenamePrefix'].trim()) {
    const cleanPrefix = sanitizeFolderName(body['filenamePrefix']);
    if (cleanPrefix) {
      opts['filenamePrefix'] = cleanPrefix + ' - ';
    }
  }

  return opts as Partial<IDownloadRequest>;
}

export async function startDesktopServer(
  root: CompositionRoot,
  requestedPort = 0,
): Promise<DesktopServerHandle> {
  const token = crypto.randomBytes(24).toString('hex');
  const jobs = new Map<string, DesktopJob>();
  const analyzeCache = new Map<string, { info: unknown; expiresAt: number }>();
  const ANALYZE_CACHE_TTL_MS = 10 * 60 * 1000;
  let afterQueueAction: 'none' | 'notify' | 'sleep' | 'shutdown' = 'none';
  let scheduledStartAt: string | null = null;
  let scheduleTimer: ReturnType<typeof setTimeout> | null = null;

  interface WatchlistEntry {
    url: string;
    title: string;
    syncedIds: string[];
    lastSyncedAt: string;
    totalCount: number;
  }

  const getWatchlistPath = () =>
    path.join(path.dirname(root.configManager.get().historyFile), 'watchlist.json');

  const loadWatchlist = async (): Promise<WatchlistEntry[]> => {
    try {
      const raw = await fsp.readFile(getWatchlistPath(), 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as WatchlistEntry[]) : [];
    } catch {
      return [];
    }
  };

  const saveWatchlist = async (items: WatchlistEntry[]): Promise<void> => {
    const filePath = getWatchlistPath();
    await fsp.mkdir(path.dirname(filePath), { recursive: true });
    await fsp.writeFile(filePath, JSON.stringify(items, null, 2), 'utf-8');
  };
  const sseClients = new Set<http.ServerResponse>();
  const localProcessRunner = new ProcessRunner();
  const mediaTools = new MediaToolsService(localProcessRunner, root.depManager);
  const localFfprobe = new FfprobeRunner(localProcessRunner, async () => {
    try {
      return await root.depManager.getBinaryPath('ffprobe');
    } catch {
      return null;
    }
  });
  const thumbDownloader = new Downloader();

  const broadcast = (eventName: string, data: unknown) => {
    const msg = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(msg);
      } catch {
        sseClients.delete(client);
      }
    }
  };

  const unsubscribe = root.eventBus.subscribe((event: AppEvent) => {
    switch (event.type) {
      case 'DOWNLOAD_QUEUED': {
        const existing = jobs.get(event.downloadId);
        if (existing) {
          existing.status = 'queued';
        }
        break;
      }
      case 'DOWNLOAD_STARTED': {
        const job = jobs.get(event.downloadId);
        if (job) {
          job.status = 'downloading';
          if (event.title && event.title !== 'Metadata Resolution Pending') {
            job.title = event.title;
          }
        }
        break;
      }
      case 'PROGRESS_UPDATE': {
        const p = event.progress;
        const job = jobs.get(p.downloadId);
        if (job) {
          job.percent = p.percent ?? job.percent;
          job.speed = p.speed;
          const mbps = parseSpeedToMbps(p.speed);
          job.speedMbps = mbps;
          if (mbps > 0) {
            job.speedHistory.push(Number(mbps.toFixed(2)));
            if (job.speedHistory.length > 28) {
              job.speedHistory.shift();
            }
          }
          job.eta = p.eta;
          if (p.downloaded > 0) {
            job.downloaded = p.downloaded;
          }
          if (p.total !== null) {
            job.total = p.total;
          }
          if (p.phase === 'merging' || p.phase === 'converting') {
            job.status = 'merging';
          } else if (p.phase === 'verifying') {
            job.status = 'verifying';
          } else {
            job.status = 'downloading';
          }
        }
        break;
      }
      case 'DOWNLOAD_COMPLETED': {
        const r = event.result;
        const job = jobs.get(r.downloadId);
        if (job) {
          job.status = 'completed';
          job.percent = 100;
          job.filePath = r.filePath;
          job.fileSize = r.fileSize;
          job.duration = r.duration;
          job.verified = r.verified;
          job.eta = 0;
        }
        break;
      }
      case 'DOWNLOAD_FAILED': {
        const job = jobs.get(event.downloadId);
        if (job) {
          job.status = 'failed';
          job.errorMessage = event.error.message;
        }
        break;
      }
      case 'DOWNLOAD_CANCELLED': {
        const job = jobs.get(event.downloadId);
        if (job && job.status !== 'paused') {
          job.status = 'cancelled';
        }
        break;
      }
    }

    broadcast('app_event', {
      event,
      jobs: Array.from(jobs.values()),
    });

    if (
      (event.type === 'DOWNLOAD_COMPLETED' ||
        event.type === 'DOWNLOAD_FAILED' ||
        event.type === 'DOWNLOAD_CANCELLED') &&
      afterQueueAction !== 'none'
    ) {
      const remaining = Array.from(jobs.values()).filter((j) =>
        ['queued', 'downloading', 'merging', 'verifying'].includes(j.status),
      ).length;
      if (remaining === 0) {
        const triggered = afterQueueAction;
        afterQueueAction = 'none';
        broadcast('after_queue_triggered', { action: triggered });
        if (triggered === 'sleep' || triggered === 'shutdown') {
          executePowerAction(triggered);
        }
      }
    }
  });

  const heartbeat = setInterval(() => {
    for (const client of sseClients) {
      try {
        client.write(': ping\n\n');
      } catch {
        sseClients.delete(client);
      }
    }
  }, 20_000);

  const enqueueDesktopJob = (
    url: string,
    formatId: string,
    audioOnly: boolean,
    title: string,
    thumbnail: string | undefined,
    proOpts: Partial<IDownloadRequest>,
  ): DesktopJob => {
    const downloadId =
      'dl-' + Date.now().toString(36) + '-' + crypto.randomBytes(2).toString('hex');
    const job: DesktopJob = {
      downloadId,
      url,
      title,
      thumbnail,
      formatId,
      audioOnly,
      proOpts,
      status: 'queued',
      percent: 0,
      speed: null,
      speedMbps: 0,
      speedHistory: [],
      eta: null,
      downloaded: 0,
      total: null,
      createdAt: new Date().toISOString(),
    };
    jobs.set(downloadId, job);

    root.orchestrator.download(
      {
        ...proOpts,
        url,
        formatId,
        audioOnly,
      },
      downloadId,
      title,
    );
    return job;
  };

  const handleRequest = async (req: http.IncomingMessage, res: http.ServerResponse) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = reqUrl.pathname;
    const method = req.method || 'GET';

    if (method === 'GET' && pathname === '/') {
      const html = renderDesktopAppHtml(token, NAZZEL_VERSION);
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(html);
      return;
    }

    if (method === 'GET' && (pathname === '/favicon.svg' || pathname === '/favicon.ico')) {
      res.writeHead(200, {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
      });
      res.end(NAZZEL_FAVICON_SVG);
      return;
    }

    if (method === 'GET' && pathname === '/manifest.webmanifest') {
      res.writeHead(200, {
        'Content-Type': 'application/manifest+json; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
      });
      res.end(NAZZEL_WEB_MANIFEST);
      return;
    }

    // Browser Extension Bridge (loopback-only, strictly chrome-extension:// or moz-extension://)
    if (pathname === '/api/extension/send') {
      const origin = typeof req.headers['origin'] === 'string' ? req.headers['origin'] : '';
      const isExtOrigin =
        origin.startsWith('chrome-extension://') || origin.startsWith('moz-extension://');
      if (isExtOrigin) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      }
      if (method === 'OPTIONS') {
        res.writeHead(isExtOrigin ? 204 : 403);
        res.end();
        return;
      }
      if (!isExtOrigin || method !== 'POST') {
        sendJson(res, 403, { error: 'Forbidden' });
        return;
      }
      try {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        if (!/^https?:\/\//i.test(url)) {
          sendJson(res, 400, { error: 'Valid HTTP(S) URL is required' });
          return;
        }
        const quickMode =
          body['mode'] === 'best' || body['mode'] === 'audio' ? String(body['mode']) : 'analyze';
        broadcast('extension_url', { url, mode: quickMode });
        sendJson(res, 200, { ok: true, mode: quickMode });
      } catch (err) {
        sendJson(res, 400, { error: err instanceof Error ? err.message : 'Invalid request' });
      }
      return;
    }

    if (pathname.startsWith('/api/')) {
      const headerToken = req.headers['x-nazzel-token'];
      const queryToken = reqUrl.searchParams.get('token');
      const provided = typeof headerToken === 'string' ? headerToken : queryToken;
      if (provided !== token) {
        sendJson(res, 401, { error: 'Unauthorized' });
        return;
      }
    }

    try {
      if (method === 'GET' && pathname === '/api/events') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
        });
        res.write(`event: init\ndata: ${JSON.stringify({ jobs: Array.from(jobs.values()) })}\n\n`);
        sseClients.add(res);
        req.on('close', () => {
          sseClients.delete(res);
        });
        return;
      }

      if (method === 'GET' && pathname === '/api/jobs') {
        sendJson(res, 200, { jobs: Array.from(jobs.values()) });
        return;
      }

      if (method === 'GET' && pathname === '/api/stats') {
        const history = await root.historyManager.readAll();
        const completed = history.filter((h) => h.status === 'completed');
        const failed = history.filter((h) => h.status === 'failed');
        const totalBytesSaved = completed.reduce((sum, h) => sum + (h.fileSize || 0), 0);
        const activeCount = Array.from(jobs.values()).filter((j) =>
          ['queued', 'downloading', 'merging', 'verifying'].includes(j.status),
        ).length;
        const successRate =
          history.length > 0 ? Math.round((completed.length / history.length) * 100) : 100;

        sendJson(res, 200, {
          stats: {
            totalDownloads: history.length,
            completedDownloads: completed.length,
            failedDownloads: failed.length,
            totalBytesSaved,
            activeCount,
            successRate,
          },
        });
        return;
      }

      if (method === 'POST' && pathname === '/api/quick-preview') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        if (!url) {
          sendJson(res, 200, { preview: null });
          return;
        }
        const preview = await fetchQuickPreview(url);
        sendJson(res, 200, { preview });
        return;
      }

      if (method === 'POST' && pathname === '/api/analyze') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        const force = body['force'] === true;
        if (!url) {
          sendJson(res, 400, { error: 'URL is required' });
          return;
        }
        const now = Date.now();
        const cached = !force ? analyzeCache.get(url) : undefined;
        if (cached && cached.expiresAt > now) {
          sendJson(res, 200, { info: cached.info, cached: true });
          return;
        }
        const analyzeId = 'an-' + now.toString(36);
        const info = await root.orchestrator.analyze(url, analyzeId);
        analyzeCache.set(url, { info, expiresAt: Date.now() + ANALYZE_CACHE_TTL_MS });
        if (analyzeCache.size > 50) {
          const firstKey = analyzeCache.keys().next().value;
          if (firstKey) {
            analyzeCache.delete(firstKey);
          }
        }
        sendJson(res, 200, { info, cached: false });
        return;
      }

      if (method === 'POST' && pathname === '/api/download') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        if (!url) {
          sendJson(res, 400, { error: 'URL is required' });
          return;
        }
        const formatId =
          typeof body['formatId'] === 'string' && body['formatId'].trim()
            ? body['formatId'].trim()
            : 'bestvideo+bestaudio/best';
        const audioOnly = Boolean(body['audioOnly']);
        const title =
          typeof body['title'] === 'string' && body['title'].trim() ? body['title'].trim() : url;
        const thumbnail =
          typeof body['thumbnail'] === 'string' && body['thumbnail'].trim()
            ? body['thumbnail'].trim()
            : undefined;
        const proOpts = extractProDownloadOptions(body);

        const job = enqueueDesktopJob(url, formatId, audioOnly, title, thumbnail, proOpts);
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { downloadId: job.downloadId, job });
        return;
      }

      if (method === 'POST' && pathname === '/api/download-batch') {
        const body = await readJsonBody(req);
        const rawItems = Array.isArray(body['items']) ? body['items'] : null;
        const rawUrls = Array.isArray(body['urls']) ? body['urls'] : [];

        const normalizedItems: Array<{ url: string; title: string; thumbnail?: string }> = [];
        if (rawItems) {
          for (const item of rawItems) {
            if (item && typeof item === 'object' && typeof (item as any).url === 'string') {
              const u = (item as any).url.trim();
              if (/^https?:\/\//i.test(u)) {
                normalizedItems.push({
                  url: u,
                  title:
                    typeof (item as any).title === 'string' && (item as any).title.trim()
                      ? (item as any).title.trim()
                      : u,
                  ...(typeof (item as any).thumbnail === 'string' && (item as any).thumbnail.trim()
                    ? { thumbnail: (item as any).thumbnail.trim() }
                    : {}),
                });
              }
            }
          }
        } else {
          for (const u of rawUrls) {
            if (typeof u === 'string' && /^https?:\/\//i.test(u.trim())) {
              const trimmed = u.trim();
              normalizedItems.push({ url: trimmed, title: trimmed });
            }
          }
        }

        if (normalizedItems.length === 0) {
          sendJson(res, 400, { error: 'No valid HTTP/HTTPS URLs provided' });
          return;
        }

        const formatId =
          typeof body['formatId'] === 'string' && body['formatId'].trim()
            ? body['formatId'].trim()
            : 'bestvideo+bestaudio/best';
        const audioOnly = Boolean(body['audioOnly']);
        const proOpts = extractProDownloadOptions(body);
        const playlistTitle =
          typeof body['playlistTitle'] === 'string' && body['playlistTitle'].trim()
            ? sanitizeFolderName(body['playlistTitle'])
            : '';
        const autoFolder = body['autoFolder'] !== false && playlistTitle.length > 0;

        let batchOutputDir = proOpts.outputDir;
        if (autoFolder) {
          const baseDir = proOpts.outputDir || root.configManager.get().outputDir;
          batchOutputDir = path.join(baseDir, playlistTitle);
          await fsp.mkdir(batchOutputDir, { recursive: true });
        }

        const padLen = Math.max(2, String(normalizedItems.length).length);
        const queued: DesktopJob[] = [];
        for (let idx = 0; idx < normalizedItems.length; idx++) {
          const item = normalizedItems[idx]!;
          const itemProOpts: Partial<IDownloadRequest> = {
            ...proOpts,
            ...(batchOutputDir ? { outputDir: batchOutputDir } : {}),
            ...(autoFolder
              ? { filenamePrefix: `${String(idx + 1).padStart(padLen, '0')} - ` }
              : {}),
          };
          queued.push(
            enqueueDesktopJob(
              item.url,
              formatId,
              audioOnly,
              item.title,
              item.thumbnail,
              itemProOpts,
            ),
          );
        }

        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { queued, count: queued.length, outputDir: batchOutputDir });
        return;
      }

      if (method === 'POST' && pathname === '/api/pause') {
        const body = await readJsonBody(req);
        const downloadId = typeof body['downloadId'] === 'string' ? body['downloadId'] : '';
        const job = jobs.get(downloadId);
        if (job) {
          job.status = 'paused';
          root.orchestrator.pause(downloadId);
          broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        }
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'POST' && pathname === '/api/resume') {
        const body = await readJsonBody(req);
        const downloadId = typeof body['downloadId'] === 'string' ? body['downloadId'] : '';
        const oldJob = jobs.get(downloadId);
        if (!oldJob) {
          sendJson(res, 404, { error: 'Job not found' });
          return;
        }
        jobs.delete(downloadId);
        const resumed = enqueueDesktopJob(
          oldJob.url,
          oldJob.formatId,
          oldJob.audioOnly,
          oldJob.title,
          oldJob.thumbnail,
          oldJob.proOpts,
        );
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { job: resumed });
        return;
      }

      if (method === 'POST' && pathname === '/api/retry') {
        const body = await readJsonBody(req);
        const downloadId = typeof body['downloadId'] === 'string' ? body['downloadId'] : '';
        const oldJob = jobs.get(downloadId);
        if (!oldJob) {
          sendJson(res, 404, { error: 'Job not found' });
          return;
        }
        jobs.delete(downloadId);
        const newJob = enqueueDesktopJob(
          oldJob.url,
          oldJob.formatId,
          oldJob.audioOnly,
          oldJob.title,
          oldJob.thumbnail,
          oldJob.proOpts,
        );
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { job: newJob });
        return;
      }

      if (method === 'POST' && pathname === '/api/pick-file') {
        const picked = await pickFileNative();
        sendJson(res, 200, { path: picked });
        return;
      }

      if (method === 'POST' && pathname === '/api/media-tool') {
        const body = await readJsonBody(req);
        const inputPath = typeof body['inputPath'] === 'string' ? body['inputPath'].trim() : '';
        const allowedOps = [
          'to-mp3',
          'to-mp4',
          'compress',
          'target-size',
          'to-gif',
          'mute',
          'speed-1.5x',
          'speed-2x',
        ];
        const operation = (
          allowedOps.includes(String(body['operation'])) ? body['operation'] : 'to-mp3'
        ) as MediaToolOperation;
        const startTime =
          typeof body['startTime'] === 'string' ? body['startTime'].trim() : undefined;
        const endTime = typeof body['endTime'] === 'string' ? body['endTime'].trim() : undefined;
        const targetSizeMb =
          typeof body['targetSizeMb'] === 'number'
            ? body['targetSizeMb']
            : Number(body['targetSizeMb']) || undefined;

        const result = await mediaTools.run({
          inputPath,
          operation,
          startTime,
          endTime,
          targetSizeMb,
        });
        sendJson(res, 200, { result });
        return;
      }

      if (method === 'POST' && pathname === '/api/merge-videos') {
        const body = await readJsonBody(req);
        const rawPaths = Array.isArray(body['inputPaths'])
          ? body['inputPaths'].filter(
              (p): p is string => typeof p === 'string' && p.trim().length > 0,
            )
          : [];
        const result = await mediaTools.mergeVideos(rawPaths);
        sendJson(res, 200, { result });
        return;
      }

      if (method === 'POST' && pathname === '/api/transcript') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        const lang =
          typeof body['lang'] === 'string' && body['lang'].trim()
            ? body['lang'].trim()
            : 'en.*,ar.*';
        if (!url || !/^https?:\/\//i.test(url)) {
          sendJson(res, 400, { error: 'Valid HTTP/HTTPS video URL is required' });
          return;
        }
        const ytdlpBin = await root.depManager.getBinaryPath('yt-dlp');
        const tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'nazzel_sub_'));
        try {
          const outTpl = path.join(tmpDir, 'sub.%(ext)s');
          await localProcessRunner.run({
            bin: ytdlpBin,
            args: [
              '--skip-download',
              '--write-subs',
              '--write-auto-subs',
              '--sub-langs',
              lang,
              '--convert-subs',
              'srt',
              '--no-playlist',
              '--no-warnings',
              '-o',
              outTpl,
              '--',
              url,
            ],
            timeoutMs: 90_000,
          });
          const files = await fsp.readdir(tmpDir);
          const srtFile = files.find((f) => f.toLowerCase().endsWith('.srt'));
          if (!srtFile) {
            sendJson(res, 404, {
              error: 'No captions or auto-subtitles found for this language on this video',
            });
            return;
          }
          const srt = await fsp.readFile(path.join(tmpDir, srtFile), 'utf8');
          const plainText = srtToCleanTranscript(srt);
          const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
          sendJson(res, 200, {
            plainText,
            srt,
            filename: srtFile,
            wordCount: words,
            charCount: plainText.length,
          });
          return;
        } finally {
          await fsp.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
        }
      }

      if (method === 'GET' && pathname === '/api/after-queue') {
        sendJson(res, 200, { action: afterQueueAction });
        return;
      }

      if (method === 'POST' && pathname === '/api/after-queue') {
        const body = await readJsonBody(req);
        const val = String(body['action'] || 'none');
        if (['none', 'notify', 'sleep', 'shutdown'].includes(val)) {
          afterQueueAction = val as typeof afterQueueAction;
        }
        sendJson(res, 200, { action: afterQueueAction });
        return;
      }

      if (method === 'GET' && pathname === '/api/schedule-queue') {
        sendJson(res, 200, { startAt: scheduledStartAt });
        return;
      }

      if (method === 'POST' && pathname === '/api/schedule-queue') {
        const body = await readJsonBody(req);
        const raw = typeof body['startAt'] === 'string' ? body['startAt'].trim() : '';
        if (scheduleTimer) {
          clearTimeout(scheduleTimer);
          scheduleTimer = null;
        }
        if (!raw) {
          scheduledStartAt = null;
          broadcast('schedule_update', { startAt: null });
          sendJson(res, 200, { startAt: null });
          return;
        }
        const m = raw.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
        if (!m) {
          sendJson(res, 400, { error: 'Time must be HH:MM (24h)' });
          return;
        }
        const hh = Number(m[1]);
        const mm = Number(m[2]);
        const now = new Date();
        const target = new Date(now);
        target.setHours(hh, mm, 0, 0);
        if (target.getTime() <= now.getTime()) {
          target.setDate(target.getDate() + 1);
        }
        const delayMs = target.getTime() - now.getTime();
        scheduledStartAt = raw;

        // Pause currently active/queued jobs so they wait until scheduled time
        for (const job of jobs.values()) {
          if (['queued', 'downloading', 'merging', 'verifying'].includes(job.status)) {
            job.status = 'paused';
            root.orchestrator.pause(job.downloadId);
          }
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        broadcast('schedule_update', { startAt: scheduledStartAt });

        scheduleTimer = setTimeout(() => {
          scheduleTimer = null;
          const startedAt = scheduledStartAt;
          scheduledStartAt = null;
          const pausedJobs = Array.from(jobs.values()).filter((j) => j.status === 'paused');
          for (const oldJob of pausedJobs) {
            jobs.delete(oldJob.downloadId);
            enqueueDesktopJob(
              oldJob.url,
              oldJob.formatId,
              oldJob.audioOnly,
              oldJob.title,
              oldJob.thumbnail,
              oldJob.proOpts,
            );
          }
          broadcast('schedule_triggered', { startAt: startedAt, resumed: pausedJobs.length });
          broadcast('schedule_update', { startAt: null });
          broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        }, delayMs);

        sendJson(res, 200, { startAt: scheduledStartAt, delayMs });
        return;
      }

      if (method === 'GET' && pathname === '/api/watchlist') {
        const items = await loadWatchlist();
        sendJson(res, 200, { items });
        return;
      }

      if (method === 'POST' && pathname === '/api/watchlist') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        const title = typeof body['title'] === 'string' ? body['title'].trim() : url;
        const syncedIds = Array.isArray(body['syncedIds'])
          ? body['syncedIds'].map((x) => String(x)).filter(Boolean)
          : [];
        if (!url) {
          sendJson(res, 400, { error: 'Playlist URL is required' });
          return;
        }
        const items = await loadWatchlist();
        const existingIdx = items.findIndex((i) => i.url === url);
        const entry: WatchlistEntry = {
          url,
          title: title || url,
          syncedIds: Array.from(
            new Set([...(existingIdx >= 0 ? items[existingIdx]!.syncedIds : []), ...syncedIds]),
          ),
          lastSyncedAt: new Date().toISOString(),
          totalCount: Math.max(
            syncedIds.length,
            existingIdx >= 0 ? items[existingIdx]!.totalCount : 0,
          ),
        };
        if (existingIdx >= 0) {
          items[existingIdx] = entry;
        } else {
          items.unshift(entry);
        }
        await saveWatchlist(items);
        sendJson(res, 200, { items });
        return;
      }

      if (method === 'DELETE' && pathname === '/api/watchlist') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        const items = (await loadWatchlist()).filter((i) => i.url !== url);
        await saveWatchlist(items);
        sendJson(res, 200, { items });
        return;
      }

      if (method === 'POST' && pathname === '/api/watchlist/sync') {
        const body = await readJsonBody(req);
        const url = typeof body['url'] === 'string' ? body['url'].trim() : '';
        if (!url) {
          sendJson(res, 400, { error: 'Playlist URL is required' });
          return;
        }
        const items = await loadWatchlist();
        const entry = items.find((i) => i.url === url);
        if (!entry) {
          sendJson(res, 404, { error: 'Playlist not found in watchlist' });
          return;
        }
        const info = await root.orchestrator.analyze(url, crypto.randomUUID());
        const plItems = info.isPlaylist && info.playlistItems ? info.playlistItems : [];
        const seen = new Set(entry.syncedIds);
        const newItems = plItems.filter((it) => it.id && !seen.has(it.id));
        const baseOut = root.configManager.get().outputDir;
        const folderName = sanitizeFolderName(entry.title || info.title || 'Playlist');
        const targetDir = path.join(baseOut, folderName);
        for (const it of newItems) {
          enqueueDesktopJob(
            it.url,
            'bestvideo+bestaudio/best',
            false,
            it.title,
            it.thumbnail ?? undefined,
            { outputDir: targetDir },
          );
          seen.add(it.id);
        }
        entry.syncedIds = Array.from(seen);
        entry.totalCount = plItems.length;
        entry.lastSyncedAt = new Date().toISOString();
        await saveWatchlist(items);
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { added: newItems.length, total: plItems.length, items });
        return;
      }

      if (method === 'POST' && pathname === '/api/probe-file') {
        const body = await readJsonBody(req);
        const filePath = typeof body['filePath'] === 'string' ? body['filePath'].trim() : '';
        if (!filePath || filePath.includes('\0')) {
          sendJson(res, 400, { error: 'Invalid file path' });
          return;
        }
        const resolved = path.resolve(filePath);
        const probe = await localFfprobe.probe(resolved);
        sendJson(res, 200, { probe, filePath: resolved });
        return;
      }

      if (method === 'POST' && pathname === '/api/download-thumbnail') {
        const body = await readJsonBody(req);
        const thumbUrl =
          typeof body['thumbnailUrl'] === 'string' ? body['thumbnailUrl'].trim() : '';
        const rawTitle = typeof body['title'] === 'string' ? body['title'].trim() : 'thumbnail';
        if (!thumbUrl || !/^https:\/\//i.test(thumbUrl)) {
          sendJson(res, 400, { error: 'Valid HTTPS thumbnail URL is required' });
          return;
        }
        const safeName = sanitizeFolderName(rawTitle) || 'thumbnail';
        const urlExt = path.extname(new URL(thumbUrl).pathname).toLowerCase();
        const ext = ['.jpg', '.jpeg', '.png', '.webp'].includes(urlExt) ? urlExt : '.jpg';
        const outDir = root.configManager.get().outputDir;
        await fsp.mkdir(outDir, { recursive: true });
        const dest = path.join(outDir, `${safeName}_thumb_${Date.now()}${ext}`);
        await thumbDownloader.downloadFile({ url: thumbUrl, destination: dest });
        sendJson(res, 200, { filePath: dest });
        return;
      }

      if (method === 'GET' && pathname === '/api/check-update') {
        const result = await root.lifecycleManager.checkUpdate();
        sendJson(res, 200, { update: result });
        return;
      }

      if (method === 'GET' && pathname === '/api/clipboard') {
        const text = await root.clipboard.readText();
        sendJson(res, 200, { text });
        return;
      }

      if (method === 'POST' && pathname === '/api/create-shortcut') {
        const shortcutPath = await createDesktopShortcut();
        sendJson(res, 200, { shortcutPath });
        return;
      }

      if (method === 'POST' && pathname === '/api/cancel') {
        const body = await readJsonBody(req);
        const downloadId = typeof body['downloadId'] === 'string' ? body['downloadId'] : '';
        if (downloadId) {
          root.orchestrator.cancel(downloadId);
        }
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'POST' && pathname === '/api/pause-all') {
        for (const job of jobs.values()) {
          if (['queued', 'downloading', 'merging', 'verifying'].includes(job.status)) {
            job.status = 'paused';
            root.orchestrator.pause(job.downloadId);
          }
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'POST' && pathname === '/api/resume-all') {
        const pausedJobs = Array.from(jobs.values()).filter((j) => j.status === 'paused');
        for (const oldJob of pausedJobs) {
          jobs.delete(oldJob.downloadId);
          enqueueDesktopJob(
            oldJob.url,
            oldJob.formatId,
            oldJob.audioOnly,
            oldJob.title,
            oldJob.thumbnail,
            oldJob.proOpts,
          );
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { count: pausedJobs.length });
        return;
      }

      if (method === 'POST' && pathname === '/api/cancel-all') {
        for (const job of jobs.values()) {
          if (['queued', 'downloading', 'merging', 'verifying', 'paused'].includes(job.status)) {
            job.status = 'cancelled';
            root.orchestrator.cancel(job.downloadId);
          }
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'POST' && pathname === '/api/retry-failed') {
        const failedJobs = Array.from(jobs.values()).filter(
          (j) => j.status === 'failed' || j.status === 'cancelled',
        );
        for (const oldJob of failedJobs) {
          jobs.delete(oldJob.downloadId);
          enqueueDesktopJob(
            oldJob.url,
            oldJob.formatId,
            oldJob.audioOnly,
            oldJob.title,
            oldJob.thumbnail,
            oldJob.proOpts,
          );
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { count: failedJobs.length });
        return;
      }

      if (method === 'POST' && pathname === '/api/open-downloads') {
        const outDir = root.configManager.get().outputDir;
        await fsp.mkdir(outDir, { recursive: true });
        const ok = openDirectoryDirectly(outDir);
        sendJson(res, ok ? 200 : 400, { ok, path: outDir });
        return;
      }

      if (method === 'POST' && pathname === '/api/clear-finished') {
        for (const [id, job] of jobs.entries()) {
          if (job.status === 'completed' || job.status === 'failed' || job.status === 'cancelled') {
            jobs.delete(id);
          }
        }
        broadcast('jobs_update', { jobs: Array.from(jobs.values()) });
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'GET' && pathname === '/api/history') {
        const history = await root.historyManager.readAll();
        const sorted = [...history].sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        );
        sendJson(res, 200, { history: sorted });
        return;
      }

      if (method === 'DELETE' && pathname === '/api/history') {
        await root.historyManager.clear();
        sendJson(res, 200, { ok: true });
        return;
      }

      if (method === 'GET' && pathname === '/api/config') {
        sendJson(res, 200, { config: root.configManager.get() });
        return;
      }

      if (method === 'PATCH' && pathname === '/api/config') {
        const body = await readJsonBody(req);
        const merged = { ...root.configManager.get(), ...body } as any;
        await root.configManager.save(merged);
        const updated = root.configManager.get();
        if (typeof updated.concurrency === 'number') {
          root.queueManager.setConcurrency(updated.concurrency);
        }
        sendJson(res, 200, { config: updated });
        return;
      }

      if (method === 'GET' && pathname === '/api/doctor') {
        const report = await root.diagnosticsRunner.run();
        sendJson(res, 200, { report });
        return;
      }

      if (method === 'POST' && pathname === '/api/repair') {
        const actions = await root.lifecycleManager.repair(root.depManager);
        const report = await root.diagnosticsRunner.run();
        sendJson(res, 200, { actions, report });
        return;
      }

      if (method === 'POST' && pathname === '/api/install-dep') {
        const body = await readJsonBody(req);
        const name = typeof body['name'] === 'string' ? body['name'].trim() : '';
        const allowed: DependencyName[] = ['yt-dlp', 'ffmpeg', 'ffprobe', 'deno'];
        if (!allowed.includes(name as DependencyName)) {
          sendJson(res, 400, { error: 'Unsupported dependency name' });
          return;
        }
        const ok = await root.depManager.install(name as DependencyName);
        const report = await root.diagnosticsRunner.run();
        sendJson(res, 200, { ok, name, report });
        return;
      }

      if (method === 'POST' && pathname === '/api/clear-cache') {
        const cleared = analyzeCache.size;
        analyzeCache.clear();
        sendJson(res, 200, { ok: true, cleared });
        return;
      }

      if (method === 'POST' && pathname === '/api/open-folder') {
        const body = await readJsonBody(req);
        const filePath = typeof body['filePath'] === 'string' ? body['filePath'] : '';
        const ok = openPathInExplorer(filePath);
        sendJson(res, ok ? 200 : 400, { ok });
        return;
      }

      if (method === 'POST' && pathname === '/api/open-file') {
        const body = await readJsonBody(req);
        const filePath = typeof body['filePath'] === 'string' ? body['filePath'] : '';
        const ok = openFileDirectly(filePath);
        sendJson(res, ok ? 200 : 400, { ok });
        return;
      }

      if (method === 'POST' && pathname === '/api/pick-folder') {
        const picked = await pickFolderNative();
        sendJson(res, 200, { path: picked });
        return;
      }

      sendJson(res, 404, { error: 'Not found' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      sendJson(res, 500, { error: message });
    }
  };

  const server = http.createServer((req, res) => {
    void handleRequest(req, res);
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(requestedPort, '127.0.0.1', () => resolve());
  });

  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : requestedPort;

  return {
    url: `http://127.0.0.1:${port}`,
    port,
    token,
    close: async () => {
      clearInterval(heartbeat);
      unsubscribe();
      for (const client of sseClients) {
        client.end();
      }
      sseClients.clear();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}
