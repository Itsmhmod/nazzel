<div align="center">
  <img src="electron/assets/icon.png" alt="Nazzel Logo" width="84" height="84" />
  <h1>Nazzel</h1>
  <p><strong>Precision Open-Source Desktop Media Downloader &amp; Offline FFmpeg Studio</strong></p>
  <p>Native Electron desktop app for <strong>Windows</strong>, <strong>macOS</strong>, and <strong>Linux</strong> — zero ads, zero tracking, 100% open source.</p>

  <p>
    <a href="https://github.com/Itsmhmod/nazzel/releases"><img src="https://img.shields.io/badge/Download-Windows%20%7C%20macOS%20%7C%20Linux-38bdf8?style=for-the-badge" alt="Download" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge" alt="MIT License" /></a>
    <a href="https://github.com/Itsmhmod/nazzel/actions"><img src="https://img.shields.io/badge/CI-Passing-fafafa?style=for-the-badge" alt="CI Status" /></a>
  </p>
</div>

---

<p align="center">
  <img src="docs/assets/screenshots/home-dark.png" alt="Nazzel Desktop App — Obsidian Dark" width="92%" />
</p>

## Highlights

- **1,000+ Supported Sites** — Download 4K / 2K / 1080p 60fps video or lossless audio (`MP3`, `M4A`, `FLAC`, `WAV`, `Opus`) from YouTube, TikTok, Instagram, X, Facebook, Vimeo, SoundCloud & more.
- **Power-User Playlist Manager** — Select custom ranges (`From → To`), invert or reverse order, filter by title, auto-create numbered folders (`01 - Title`) with live save-path preview, and download in exact FIFO order.
- **Smart Controls** — Auto-cut sponsor segments via SponsorBlock, embed AR/EN captions, split long videos by YouTube Chapters, pause/resume partial downloads, and schedule **After-Queue actions** (`Sleep` / `Shutdown`).
- **Built-in Media Tools Studio (6 Offline Utilities)**:
  1. **Playlist Length & Study Calculator** — 1x–2x playback speeds & daily study finish date estimator.
  2. **Transcript & Captions Extractor** — Clean AI-ready plain text (for ChatGPT/Gemini) & `.SRT` subtitles.
  3. **Offline FFmpeg Converter + Exact Target Size MB** — Extract MP3, compress to exact `8 MB (Discord)` / `16 MB (WhatsApp)` / `25 MB (Email)` / Custom MB, convert to MP4, GIF, mute, speed `1.5x/2.0x`, and trim.
  4. **Lossless Video Merger** — Join 2+ videos into a single MP4 in seconds with zero re-encoding.
  5. **HD Cover Grabber** — Fetch & save max-resolution thumbnails.
  6. **FFprobe Media Inspector** — Inspect codecs, bitrate, resolution, FPS & streams.
- **Self-Healing Engine** — Automatically installs & SHA-256 verifies `yt-dlp`, `FFmpeg`, `FFprobe`, and `Deno` on Windows, macOS, and Linux, with one-click **Auto-Fix All** inside `Settings → Engine & Repair`.
- **Fluid Motion & 3 Harmonized Themes** — Silky GPU-accelerated sliding navigation, smooth open/close Command Palette (`Ctrl+K`), accordions, and staggered reveals across **Obsidian Dark**, **Midnight Slate**, and **Snow Light**, with full **English (`LTR`)** and **Arabic (`العربية RTL`)** support.

---

## Screenshots

| Media Tools Studio | Engine & Auto-Repair |
| :---: | :---: |
| ![Media Tools Studio](docs/assets/screenshots/media-tools-studio.png) | ![Settings Engine](docs/assets/screenshots/settings-engine.png) |

| 3 Harmonized Themes | Arabic RTL + Snow Light |
| :---: | :---: |
| ![Themes](docs/assets/screenshots/settings-themes.png) | ![Arabic Light](docs/assets/screenshots/home-arabic-light.png) |

---

## Download

Download the native installer for your OS from [GitHub Releases](https://github.com/Itsmhmod/nazzel/releases):

- **Windows**: `Nazzel-Setup.exe` (installer) or `Nazzel-Portable.exe`
- **macOS**: `Nazzel-macOS-arm64.dmg` (Apple Silicon) or `Nazzel-macOS-x64.dmg` (Intel)
- **Linux**: `Nazzel-Linux-x64.AppImage` or `Nazzel-Linux-x64.deb`

All release artifacts include `DESKTOP_SHA256SUMS.txt` for integrity verification.

---

## Development

```bash
git clone https://github.com/Itsmhmod/nazzel.git
cd nazzel
npm ci
npm run build
npm run desktop
```

### Verification & Tests

```bash
npm run typecheck:all
npm run lint
npm run format:check
npm run test
```

### Packaging Desktop Installers Locally

```bash
npm run pack:win    # Windows NSIS + Portable (.exe)
npm run pack:mac    # macOS Apple Silicon + Intel (.dmg)
npm run pack:linux  # Linux AppImage + .deb
```

---

## Architecture

```
electron/           # Native frameless Electron shell, Tray, Windows/macOS/Linux native dialogs
src/
  desktop/          # CompositionRoot, local HTTP + SSE API server, UI, brand icon
  application/      # DownloadOrchestrator, QueueManager, LifecycleManager, Recovery, History
  domain/           # Pure types, errors, events, constants (zero external deps)
  infrastructure/   # YtDlpEngine, MediaToolsService, FfprobeRunner, Downloader, DependencyManager
  config/           # Zod schema, defaults, path resolution
  shared/           # Logger, retry, sanitize, semver, version
```

---

## License

[MIT](LICENSE) — 100% Free & Open Source.
