# Nazzel Desktop App — Complete End-to-End Audit Tree

> Complete mapping of every user action, button, API route, backend handler, and resulting UI/disk state across Nazzel Desktop App (`Electron` + `Node.js` + `yt-dlp` + `FFmpeg` + `FFprobe`).

## 1. Critical Bugs Found & Fixed

| # | Area | Root Cause | Fix |
|---|---|---|---|
| 1 | **Progress stuck at 0%** | `YtDlpEngine` passed `--print-json` without `--progress` (which implies `--quiet` in `yt-dlp`), AND `--progress-template` used hand-rolled JSON that broke on Windows `\` backslashes and unquoted `NA`. | Added `--progress`, `--no-playlist`, and pipe-delimited `NAZZEL_PROGRESS\|...` + `NAZZEL_POST\|...` templates parsed safely in `YtDlpOutputParser`. |
| 2 | **Post-merge `VERIFY_FAILURE`** | `--print-json` prints `_filename` before FFmpeg remux/MP3 conversion, so `ffprobe` probed the old pre-merge path. | Added `--print after_move:NAZZEL_FILEPATH\|%(filepath)s` + real `fs.stat` file size after post-processing. |
| 3 | **Queue shown backwards** | `renderJobs()` called `[...state.jobs].reverse()`, putting the last queued (`0%`) items at the top and hiding active downloads at the bottom. | Sort cleanly: Active (`downloading/merging/verifying`) → `queued` in exact FIFO order → `paused` → `completed/failed/cancelled`, with queue order index badges. |
| 4 | **Format filter rejected** | `validateFormatId()` rejected `<=` in `bestvideo[height<=1080]+bestaudio/best[height<=1080]`. | Updated regex in `src/shared/sanitize.ts` + added unit test. |
| 5 | **Native folder picker** | Used legacy PowerShell `FolderBrowserDialog`. | Added native Electron `dialog.showOpenDialog` IPC (`pickFolder`, `pickFile`, `pickFiles`) + modern Explorer fallback. |

## 2. Full Screen & Button Map

- **Download View (`#view-download`)**: Paste / Global `Ctrl+V` → `POST /api/quick-preview` + `POST /api/analyze` (10m cache) → Video Card (real `yt-dlp` sizes, `4K..240p + Audio`, Raw Streams filter, Folder picker, Captions, Auto-Cut Sponsor Ads, Split Chapters, Prefix) / Playlist Card (Quality pills, Folder picker, reactive Numbered Folder + live save path preview, All/None/Invert/Reverse/Range/Filter, Copy URLs, Duration Calc) / Multiple Links Batch → `POST /api/download` or `POST /api/download-batch`.
- **Queue View (`#view-queue`)**: Live SSE stream (`GET /api/events`), FIFO ordering with Active-first grouping, Pause/Resume/Cancel/Retry/Play/Open Folder, Pause All/Resume All/Retry Failed/Cancel All/Clear Finished, After-Queue Action (`Nothing / Alert / Sleep PC / Shutdown 30s`).
- **Media Tools Studio (`#view-tools`)**: Playlist Calc, Transcript Extractor (`POST /api/transcript`), FFmpeg Converter + Target Size MB (`POST /api/media-tool`), Lossless Video Merger (`POST /api/merge-videos`), HD Cover Grabber (`POST /api/download-thumbnail`), FFprobe Inspector (`POST /api/probe-file`).
- **History View (`#view-history`)**: `GET /api/stats`, `GET /api/history`, search, status filter, Play, Reveal in Folder, Copy URL, Download Again, Clear All.
- **Settings Control Center (`#view-settings`)**: General (Output Folder, Default Quality, Concurrency `1–5`, Retries `0–10`, Auto-Paste, Desktop Icon, Notifications), Appearance (3 Theme Cards + Language), Download Rules (single source of truth persisted in `localStorage`), Engine & Repair (Health Banner, Auto-Fix All, per-tool Install/Reinstall, Live Repair Log, Clear Cache, Check Updates, Reset Defaults).
