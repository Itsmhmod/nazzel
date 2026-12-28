import { AppError } from '@nazzel/domain/errors.js';
import type { IMediaInfo, IDownloadProgress } from '@nazzel/domain/types.js';

export class YtDlpOutputParser {
  /**
   * Parses the single-line JSON output of `yt-dlp --dump-json`.
   */
  parseMediaInfo(rawJson: string, fallbackUrl: string): IMediaInfo {
    let raw: any;
    try {
      raw = JSON.parse(rawJson);
    } catch (err) {
      throw AppError.from('EXTRACTOR_FAILURE', err, {
        url: fallbackUrl,
        reason: 'Failed to parse JSON output',
      });
    }

    const isPlaylist = raw._type === 'playlist' || Array.isArray(raw.entries);
    const playlistItems =
      isPlaylist && Array.isArray(raw.entries)
        ? raw.entries
            .filter((e: any) => e && (e.url || e.webpage_url || e.id))
            .map((e: any) => {
              const entryUrl =
                e.webpage_url ||
                (typeof e.url === 'string' && /^https?:\/\//i.test(e.url)
                  ? e.url
                  : e.id &&
                      String(raw.extractor || '')
                        .toLowerCase()
                        .includes('youtube')
                    ? `https://www.youtube.com/watch?v=${e.id}`
                    : e.url || fallbackUrl);
              const thumb =
                e.thumbnail ||
                (Array.isArray(e.thumbnails) && e.thumbnails.length > 0
                  ? e.thumbnails[e.thumbnails.length - 1]?.url || null
                  : null);
              return {
                id: String(e.id || 'unknown'),
                title: String(e.title || 'Untitled'),
                url: String(entryUrl),
                duration: typeof e.duration === 'number' ? e.duration : null,
                thumbnail: thumb,
                uploader: e.uploader || e.channel || raw.uploader || null,
              };
            })
        : undefined;

    const coverThumbnail =
      raw.thumbnail ||
      (Array.isArray(raw.thumbnails) && raw.thumbnails.length > 0
        ? raw.thumbnails[raw.thumbnails.length - 1]?.url || null
        : null) ||
      playlistItems?.[0]?.thumbnail ||
      null;

    return {
      id: raw.id || 'unknown',
      title: raw.title || 'Untitled',
      url: raw.webpage_url || fallbackUrl,
      duration: typeof raw.duration === 'number' ? raw.duration : null,
      thumbnail: coverThumbnail,
      isPlaylist,
      playlistCount:
        typeof raw.playlist_count === 'number'
          ? raw.playlist_count
          : playlistItems
            ? playlistItems.length
            : undefined,
      ...(playlistItems ? { playlistItems } : {}),
      extractor: raw.extractor || 'unknown',
      uploadDate: raw.upload_date || null,
      uploader: raw.uploader || raw.channel || null,
      viewCount: raw.view_count || null,
      formats: Array.isArray(raw.formats)
        ? raw.formats.map((f: any) => ({
            formatId: f.format_id,
            ext: f.ext,
            resolution:
              f.format_note === 'audio only'
                ? null
                : f.resolution || `${f.width}x${f.height}` || null,
            fps: f.fps || null,
            vcodec: f.vcodec === 'none' ? null : f.vcodec,
            acodec: f.acodec === 'none' ? null : f.acodec,
            filesize: typeof f.filesize === 'number' && f.filesize > 0 ? f.filesize : null,
            tbr: f.tbr || null,
            note: f.format_note || null,
            isVideoOnly: f.acodec === 'none' && f.vcodec !== 'none',
            isAudioOnly: f.vcodec === 'none' && f.acodec !== 'none',
          }))
        : [],
    };
  }

  /**
   * Parses the final post-processed file path emitted by `--print after_move:NAZZEL_FILEPATH|%(filepath)s`.
   */
  parseFinalFilePath(line: string): string | null {
    const trimmed = line.trim();
    if (!trimmed.startsWith('NAZZEL_FILEPATH|')) {
      return null;
    }
    const p = trimmed.slice('NAZZEL_FILEPATH|'.length).trim();
    return p && p !== 'NA' ? p : null;
  }

  /**
   * Parses a single line from the yt-dlp download stdout.
   * Supports both the bulletproof pipe-delimited `NAZZEL_PROGRESS|...` / `NAZZEL_POST|...`
   * format and legacy JSON `{"_type":"progress"...}` format.
   */
  parseProgressLine(
    line: string,
    url: string,
    expectedDurationSec?: number | null,
  ): IDownloadProgress | null {
    const trimmed = line.trim();

    if (trimmed.startsWith('NAZZEL_POST|')) {
      return {
        downloadId: url,
        percent: 99,
        speed: null,
        eta: 0,
        downloaded: 0,
        total: null,
        phase: 'merging',
      };
    }

    // Parse ffmpeg live progress (used during --download-sections clip trims & HLS downloads)
    const ffTimeMatch = trimmed.match(/\btime=(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?/);
    if (ffTimeMatch) {
      const hh = Number(ffTimeMatch[1]) || 0;
      const mm = Number(ffTimeMatch[2]) || 0;
      const ss = Number(ffTimeMatch[3]) || 0;
      const frac = ffTimeMatch[4] ? Number(`0.${ffTimeMatch[4]}`) : 0;
      const elapsedSec = hh * 3600 + mm * 60 + ss + frac;
      const speedMatch = trimmed.match(/\bspeed=\s*([0-9.]+x)/i);
      const speedVal = speedMatch ? speedMatch[1]! : null;
      const speedNum = speedVal ? parseFloat(speedVal) : 0;
      const pct =
        expectedDurationSec && expectedDurationSec > 0
          ? Math.max(1, Math.min(99, Number(((elapsedSec / expectedDurationSec) * 100).toFixed(1))))
          : null;
      const eta =
        expectedDurationSec && expectedDurationSec > elapsedSec && speedNum > 0
          ? Math.ceil((expectedDurationSec - elapsedSec) / speedNum)
          : null;
      return {
        downloadId: url,
        percent: pct,
        speed: speedVal,
        eta,
        downloaded: 0,
        total: null,
        phase: 'downloading',
      };
    }

    if (trimmed.startsWith('NAZZEL_PROGRESS|')) {
      const parts = trimmed.split('|');
      // 0:NAZZEL_PROGRESS, 1:percent_str, 2:speed_str, 3:eta, 4:downloaded, 5:total, 6:total_est, 7:frag_idx, 8:frag_cnt, 9+:filepath
      const cleanNum = (v: string | undefined): number | null => {
        if (!v) {
          return null;
        }
        const s = v.replace(/%/g, '').trim();
        if (!s || s === 'NA' || s === 'None' || s === 'Unknown') {
          return null;
        }
        const n = Number(s);
        return Number.isFinite(n) ? n : null;
      };
      const cleanStr = (v: string | undefined): string | null => {
        if (!v) {
          return null;
        }
        const s = v.trim();
        return !s || s === 'NA' || s === 'None' || s === 'Unknown' ? null : s;
      };

      const percent = cleanNum(parts[1]);
      const speed = cleanStr(parts[2]);
      const eta = cleanNum(parts[3]);
      const downloaded = cleanNum(parts[4]) ?? 0;
      const total = cleanNum(parts[5]) ?? cleanNum(parts[6]);
      const fragIdx = cleanNum(parts[7]);
      const fragCnt = cleanNum(parts[8]);
      const filePathRaw = parts.length > 9 ? cleanStr(parts.slice(9).join('|')) : null;

      const progress: IDownloadProgress = {
        downloadId: url,
        percent,
        speed,
        eta,
        downloaded,
        total,
        phase: 'downloading',
        ...(fragIdx !== null && fragCnt !== null
          ? { fragment: { current: fragIdx, total: fragCnt } }
          : {}),
      };
      if (filePathRaw) {
        (progress as any).activeFile = filePathRaw;
      }
      return progress;
    }

    if (!trimmed.startsWith('{"_type":"progress"')) {
      return null;
    }

    try {
      const raw = JSON.parse(trimmed);
      const fragment =
        raw.frag_count && raw.frag_count !== 'NA'
          ? {
              current: Number(raw.frag_index),
              total: Number(raw.frag_count),
            }
          : undefined;

      const progress: IDownloadProgress = {
        downloadId: url,
        percent: raw.percent === 'NA' ? null : Number(raw.percent),
        speed: raw.speed === 'NA' ? null : raw.speed,
        eta: raw.eta === 'NA' ? null : Number(raw.eta),
        downloaded: raw.downloaded === 'NA' ? 0 : Number(raw.downloaded),
        total: raw.total === 'NA' ? null : Number(raw.total),
        phase: 'downloading',
        activeFile: raw.filename && raw.filename !== 'NA' ? raw.filename : undefined,
      };

      if (fragment) {
        (progress as any).fragment = fragment;
      }

      return progress;
    } catch {
      return null;
    }
  }

  /**
   * Parses the final metadata JSON emitted at the end of a download.
   */
  parseFinalMetadata(line: string): any | null {
    if (line.startsWith('{') && line.includes('"id":') && !line.includes('"_type":"progress"')) {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    }
    return null;
  }
}
