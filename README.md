# Nazzel

> **Precision Open-Source Media Downloader & Offline FFmpeg Studio** — Native Desktop App (`Electron`), Local UI (`nazzel ui`), Interactive TUI (`Ink`), and Scriptable CLI for Windows, macOS & Linux.

[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/Tests-282%20Passed-22c55e.svg)](#testing)
[![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20macOS%20%7C%20Linux-fafafa.svg)](#installation)

---

## Highlights

- **1,000+ Supported Sites** — Powered by managed `yt-dlp`, `FFmpeg`, `FFprobe`, and `Deno` with automatic SHA-256 verification and post-download integrity checks.
- **Native Desktop App (`Electron`) & Local UI (`nazzel ui`)** — Precision monochrome interface inspired by Linear & Raycast, featuring:
  - **3 Harmonized Themes**: Obsidian Dark, Midnight Slate, and Snow Light.
  - **Full Bilingual Support**: English (`LTR`) & Arabic (`العربية RTL`) with instant switching.
  - **Smart Analyze Cache & Instant oEmbed Preview** (~250ms title/thumbnail preview while formats resolve).
  - **4K / 2K / 1080p 60fps & Audio (MP3/M4A/FLAC/WAV/Opus)** with real `yt-dlp` file sizes, SponsorBlock auto-cut, AR/EN captions, and **Split by YouTube Chapters**.
  - **Power-User Playlist Manager**: Custom ranges (`From → To`), Invert, Reverse Order, Live Save Path Preview, Numbered Auto-Folders (`01 - Title`), and exact FIFO Queue ordering with live speed sparklines, Pause/Resume, and **After-Queue actions** (`Sleep` / `Shutdown`).
- **Built-in Media Tools Studio (6 Offline Utilities)**:
  1. **Playlist Length & Study Calculator** — 1x–2x playback speeds & daily study finish date estimator.
  2. **Transcript & Captions Extractor** — Clean AI-ready plain text (for ChatGPT/Gemini) & `.SRT` subtitles.
  3. **Offline FFmpeg Converter + Target Size MB** — Extract MP3, Compress to exact `8 MB (Discord)` / `16 MB (WhatsApp)` / `25 MB (Email)` / Custom MB, To MP4, GIF, Mute, Speed `1.5x/2.0x`, and Trim.
  4. **Lossless Video Merger** — Join 2+ videos into a single MP4 in seconds with zero re-encoding.
  5. **HD Cover Grabber** — Fetch & save max-resolution thumbnails.
  6. **FFprobe Media Inspector** — Inspect codecs, bitrate, resolution, FPS & streams.
- **Self-Healing Engine (`nazzel doctor` & `Settings → Engine & Repair`)** — One-click auto-fix or per-dependency reinstall for `yt-dlp`, `FFmpeg`, `FFprobe`, and `Deno`.

---

## Installation

### Windows (PowerShell — Standalone Binary)
```powershell
irm https://raw.githubusercontent.com/Itsmhmod/nazzel/main/install.ps1 | iex
```

### macOS / Linux (Standalone Binary)
```bash
curl -fsSL https://raw.githubusercontent.com/Itsmhmod/nazzel/main/install.sh | bash
```

Or download standalone native binaries directly from [GitHub Releases](https://github.com/Itsmhmod/nazzel/releases) (`windows-x64`, `windows-arm64`, `darwin-x64`, `darwin-arm64`, `linux-x64`, `linux-arm64` — all verified with `SHA256SUMS` and build provenance attestations).

---

## Quick Usage

```bash
# Launch the Desktop UI
nazzel ui

# Interactive Terminal TUI
nazzel https://www.youtube.com/watch?v=...

# Check & auto-repair engine dependencies
nazzel doctor
nazzel repair

# Self-update Nazzel
nazzel update
```

---

## Running the Native Electron Desktop App from Source

```bash
git clone https://github.com/Itsmhmod/nazzel.git
cd nazzel
npm ci
npm run build
npm run desktop
```

---

## Testing & Verification

```bash
npm run typecheck:all
npm run lint
npm run format:check
npm run test          # 43 test files · 282 automated tests
npm run build
npm run bundle
```

---

## Architecture

```
src/
  cli/            # Entry point, Commander commands, CompositionRoot, exit codes
  desktop/        # Local HTTP + SSE Desktop API server, UI, brand icon
  tui/            # React + Ink terminal UI screens & state machine
  application/    # DownloadOrchestrator, QueueManager, LifecycleManager, Recovery, History
  domain/         # Pure types, errors, events, constants (zero external deps)
  infrastructure/ # YtDlpEngine, MediaToolsService, FfprobeRunner, Downloader, DependencyManager
  config/         # Zod schema, defaults, path resolution
  shared/         # Logger, retry, sanitize, semver
electron/         # Native frameless Electron shell, Tray, native Windows 11 dialogs
website/          # Open-source Landing Page (auto-deployed via GitHub Pages)
```

---

## License

[MIT](LICENSE) — 100% Free & Open Source. Zero ads, zero tracking.
