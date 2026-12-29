# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-12-29

### Added
- **Frame-Accurate Visual Clip Trimmer**: Dual-handle timeline slider, quick presets (`First 30s`, `First 1m`, `Last 30s`), Arabic numeral normalization, unique `[clip ...]` filenames, `--force-keyframes-at-cuts`, and automatic local FFmpeg fallback so 100% of sites produce exact clips.
- **Schedule Queue (Overnight Auto-Start)**: Set a start time in the Queue tab to automatically launch queued downloads overnight and pair with `After Queue: Sleep / Shutdown`.
- **Smart Playlist Watchlist Sync**: Save playlists and sync only newly uploaded videos without re-downloading previously fetched items.
- **AI-Ready Transcript Prompts**: 1-click `Summarize`, `Key Takeaways`, and `Study Quiz` prompt copy buttons inside the Transcript Extractor for ChatGPT & Gemini.
- **Browser Extension (Chrome / Edge / Brave)**: Lightweight Manifest V3 extension (`Nazzel-Browser-Extension-v0.3.0.zip`) with right-click *Send to Nazzel* over authenticated loopback.

### Fixed
- **Live Progress Streaming**: Stream `stderr` and `ffmpeg` `\r` progress lines (`--no-quiet`, `--progress-delta 0.25`) so clip trims and HLS downloads animate smoothly from 0% to 100%, with an animated indeterminate bar during initial connection.
- **Faster Analyze & Download Startup**: Enabled persistent `yt-dlp` cache directory (`--cache-dir`) and `--concurrent-fragments 4` to avoid re-deciphering player scripts on every run.
- **Natural Arabic Localization**: Refined Arabic UI labels across Download, Tools Studio, Queue, and Settings to natural, everyday phrasing.

## [0.2.1] - 2026-12-28

### Added
- **Quiet In-App Update Banner**: Checks GitHub Releases once on startup and displays a non-intrusive download banner only when a newer version is available.
- **Smart Clipboard Watcher (Opt-In)**: Optional toggle in `Settings → General` that detects copied media links and surfaces a 1-click floating `Analyze` pill.
- **1-Click `Update yt-dlp` Button**: Dedicated quick-update button inside `Settings → Engine & Repair`.
- **Official `winget` Manifests**: Added Microsoft `winget-pkgs` 1.6.0 manifests under `packaging/winget/`.

### Fixed
- **Exact Video File Sizes**: Removed inaccurate bitrate-based (`tbr` / `filesize_approx`) size guesses so quality cards display only exact server-reported byte sizes and download the exact measured stream.
- **Website Mobile & Tablet Responsiveness**: Full responsive redesign (`<= 960px`, `<= 720px`, `<= 420px`), glassmorphic mobile navigation drawer, `minmax(0, 1fr)` Live Preview fix, and streamlined minimal `support.html`.

## [0.2.0] - 2026-12-27

### Added
- **Native Cross-Platform Desktop App**: Built a frameless Electron desktop shell for **Windows**, **macOS** (Apple Silicon & Intel), and **Linux** (`AppImage` & `.deb`) with system tray integration, native OS file/folder pickers, and maximized startup.
- **Media Tools Studio (6 Offline Utilities)**:
  - YouTube Playlist Length & Daily Study Calculator (1x–2x playback speeds).
  - Transcript & Captions Extractor (clean AI-ready text & `.SRT`).
  - Offline FFmpeg Converter with **Exact Target Size MB** presets (`8 MB Discord`, `16 MB WhatsApp`, `25 MB Email`, or custom MB), MP3 extraction, MP4 conversion, GIF creation, mute, `1.5x`/`2.0x` speed, and clip trimming.
  - Lossless Video Merger (zero re-encoding).
  - HD Cover & Thumbnail Grabber.
  - FFprobe Media Inspector.
- **Power-User Playlist Manager**: Custom range selector (`From → To`), title filter, invert/reverse order, numbered auto-folders (`01 - Title`) with live save-path preview, and strict FIFO queue ordering.
- **Premium Motion System**: GPU-accelerated sliding rail indicator, horizontal sliding segmented controls, smooth open/close Command Palette (`Ctrl+K`), CSS Grid accordion for Target Size, staggered quality cards, smooth theme cross-fades, and `prefers-reduced-motion` support.
- **3 Harmonized Themes & Full Arabic RTL**: Instant switching between **Obsidian Dark**, **Midnight Slate**, and **Snow Light**, plus full English (`LTR`) and Arabic (`RTL`) localization.
- **Cross-Platform Self-Healing Engine**: Auto-installation and SHA-256 verification for `yt-dlp`, `FFmpeg`, `FFprobe`, and `Deno` on Windows, macOS (`evermeet.cx`), and Linux (`x64` & `arm64`), with one-click **Auto-Fix All**.

### Changed
- Streamlined the Home screen by removing the redundant `Recent Downloads` shelf (full history lives in the dedicated History tab) and optically centering the hero across compact and maximized windows.
- Hardened `YtDlpEngine` with `--no-cache-dir` and extended metadata analysis timeouts (`60s` video / `90s` playlist).

### Removed
- Removed legacy CLI, Ink TUI, Node SEA packaging scripts, and static landing page files to focus 100% on the native desktop application.

## [0.1.1] - 2026-12-25

### Added
- Native lifecycle manager (`nazzel update`, `nazzel repair`, `nazzel uninstall`) with lock management and rollback support.
- Strict runtime validation for GitHub API responses, SHA-256 checksums, SemVer comparisons, and output path confinement.
- Installer scripts (`install.ps1` for Windows, `install.sh` for macOS/Linux).

### Fixed
- Fixed Windows SEA `https.get` assertion crash by using `fetch` in `Downloader`.
- Fixed ESM `spawn` usage, cross-device `EXDEV` replacement, and PowerShell escaping in `NodeLifecyclePlatform`.
- Fixed lazy binary resolution in `CompositionRoot`, `YtDlpEngine`, and `FfprobeRunner` for fast CLI startup and seamless in-TUI repair.
- Fixed input validation error emission in `DownloadOrchestrator` so invalid requests never hang `--no-tui` mode.
- Replaced shell-based `cmd /c move` with filesystem-native `move` in `DependencyManager`.

## [0.1.0] - 2026-09-29

### Added
- Standalone SEA (Single Executable Application) distribution foundation exists for Windows, macOS, and Linux.
- Native targets (`windows-x64`, `windows-arm64`, `darwin-x64`, `darwin-arm64`, `linux-x64`, `linux-arm64`) are successfully built by CI.
- Automated provenance attestation, release manifests, and SHA256SUMS generated for all native binaries.
- Terminal-first CLI and TUI for downloading media powered by yt-dlp.

### Known Limitations
- Windows GitHub-hosted YouTube external smoke tests can be affected by external service restrictions (e.g., YouTube IP bans/rate limits). This does not affect artifact integrity.
- Standalone binaries require manual placement in the PATH. There is no automated installer available yet.
