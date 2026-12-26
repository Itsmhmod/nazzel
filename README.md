<div align="center">

<img src="electron/assets/icon.png" alt="Nazzel Logo" width="96" height="96" />

# Nazzel

### **Download anything. Convert offline. Zero ads.**

**Precision open-source media downloader & offline FFmpeg studio** — built as a native desktop app (`Electron`), local web UI (`nazzel ui`), interactive terminal UI (`Ink`), and scriptable CLI for **Windows, macOS, and Linux**.

[![Latest Release](https://img.shields.io/github/v/release/Itsmhmod/nazzel?style=for-the-badge&color=38bdf8&labelColor=09090b)](https://github.com/Itsmhmod/nazzel/releases/latest)
[![CI Status](https://img.shields.io/github/actions/workflow/status/Itsmhmod/nazzel/ci.yml?branch=main&style=for-the-badge&label=CI&labelColor=09090b)](https://github.com/Itsmhmod/nazzel/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/Tests-282%20Passed-22c55e?style=for-the-badge&labelColor=09090b)](#testing--verification)
[![License: MIT](https://img.shields.io/badge/License-MIT-fafafa?style=for-the-badge&labelColor=09090b)](LICENSE)

[![Platforms](https://img.shields.io/badge/Windows%20%7C%20macOS%20%7C%20Linux-Native%20App%20%26%20CLI-18181b?style=flat-square&logo=electron&logoColor=38bdf8)](#download--installation)
[![Bilingual](https://img.shields.io/badge/Languages-English%20LTR%20%26%20العربية%20RTL-18181b?style=flat-square)](#visual-tour)
[![Zero Telemetry](https://img.shields.io/badge/Privacy-100%25%20Local%20%26%20Zero%20Tracking-18181b?style=flat-square)](#why-nazzel)

<p align="center">
  <a href="https://github.com/Itsmhmod/nazzel/releases/latest"><b>Download App</b></a>
  &nbsp;·&nbsp;
  <a href="https://itsmhmod.github.io/nazzel/"><b>Live Website</b></a>
  &nbsp;·&nbsp;
  <a href="#visual-tour"><b>Screenshots</b></a>
  &nbsp;·&nbsp;
  <a href="#media-tools-studio"><b>Media Studio</b></a>
  &nbsp;·&nbsp;
  <a href="#cli--terminal-tui"><b>CLI & TUI</b></a>
  &nbsp;·&nbsp;
  <a href="#architecture"><b>Architecture</b></a>
</p>

<br />

<img src="docs/assets/screenshots/home-dark.png" alt="Nazzel Desktop App — Obsidian Dark" width="100%" />

</div>

---

## Why Nazzel?

Most downloaders force you to choose between shady ad-filled websites that cap quality at 720p, or memorizing cryptic 15-flag terminal commands. **Nazzel gives you both worlds** — a precision Linear/Raycast-inspired native desktop app AND a blazing-fast terminal CLI, running **100% locally** on your machine.

| Feature | **Nazzel** | Online Downloader Sites | Raw CLI (`yt-dlp` alone) |
| :--- | :---: | :---: | :---: |
| **Zero Ads, Popups & Trackers** | ✅ 100% Local | ❌ Heavy Ads / Malware | ✅ |
| **4K / 2K / 1080p 60fps + Real File Sizes** | ✅ | ❌ Capped / Fake | ✅ Manual flags |
| **Power-User Playlist Manager (Range, Invert, Folders)** | ✅ | ❌ | ⚠️ Complex scripts |
| **Built-in 6-in-1 Offline FFmpeg Media Studio** | ✅ | ❌ | ❌ Separate commands |
| **Target-Size Compression (`8MB` Discord / `16MB` WhatsApp)** | ✅ 1-Click | ❌ | ❌ Manual 2-pass math |
| **AI-Ready Transcript & `.SRT` Extractor** | ✅ | ❌ | ⚠️ Manual parsing |
| **Self-Healing Engine (`yt-dlp`, `FFmpeg`, `FFprobe`, `Deno`)** | ✅ Auto-Fix All | N/A | ❌ Manual PATH setup |
| **Native Desktop App + Interactive TUI + CLI** | ✅ All 3 Included | ❌ Browser only | ❌ CLI only |
| **Full English (`LTR`) & Arabic (`العربية RTL`) UI** | ✅ Instant Switch | ❌ | ❌ |

---

## Visual Tour

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/media-tools-studio.png" alt="Media Tools Studio" width="100%" />
      <br />
      <b>6-in-1 Offline Media Tools Studio</b><br />
      <sub>Playlist Study Calc, AI Transcript, Target-Size FFmpeg Converter, Lossless Merger, HD Cover & FFprobe Inspector.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/home-arabic-light.png" alt="Snow Light Theme & Arabic RTL" width="100%" />
      <br />
      <b>Snow Light Theme & Full Arabic RTL (العربية)</b><br />
      <sub>Native Cairo & Inter typography with instant LTR/RTL layout mirroring.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/settings-themes.png" alt="3 Harmonized Themes" width="100%" />
      <br />
      <b>3 Harmonized Precision Themes</b><br />
      <sub>Obsidian Dark, Midnight Slate, and Snow Light — zero harsh neon, pure contrast.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/screenshots/settings-engine.png" alt="Self-Healing Engine & Repair" width="100%" />
      <br />
      <b>Self-Healing Engine & Repair</b><br />
      <sub>One-click <b>Auto-Fix All</b> or per-tool reinstall with SHA-256 checksum verification.</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>Preview the Open-Source Landing Page</b> (auto-deployed to GitHub Pages)</summary>
<br />
<div align="center">
  <img src="docs/assets/screenshots/landing-page.png" alt="Nazzel Landing Page" width="95%" />
</div>
</details>

---

## Key Capabilities

### Precision Downloader & Playlist Engine
- **1,000+ Supported Sites** — YouTube, TikTok, X/Twitter, Instagram, Facebook, Vimeo, Reddit, SoundCloud, and more via managed `yt-dlp`.
- **Instant oEmbed Preview (~250ms) + 10-Min Smart Cache** — See the title and thumbnail immediately while full formats resolve in the background.
- **Real File Sizes Only** — Displays actual `yt-dlp` stream sizes across `4K (2160p)`, `2K (1440p)`, `1080p 60fps`, `720p`, `480p`, `360p`, and Audio (`MP3 / M4A / FLAC / WAV / Opus`), plus a **Raw Streams** explorer.
- **Creator & Student Extras** — **Split by YouTube Chapters**, **Include AR/EN Subtitles**, and **Auto-Cut Sponsor Ads (SponsorBlock)**.
- **Power-User Playlist Manager** — Pick exact ranges (`From → To`), Select All / None / Invert / Reverse Order, Filter by keyword, Copy URLs, and toggle **Numbered Auto-Folders (`01 - Title`)** with a live save-path preview.
- **Exact FIFO Queue + After-Queue Actions** — Real-time progress, speed & ETA, Pause / Resume / Retry Failed / Clear Finished, floating mini-bar, and automatic **Alert / Sleep PC / Shutdown (30s)** when the queue finishes.

### Media Tools Studio
All 6 tools run **100% locally** using your managed `FFmpeg`, `FFprobe`, and `yt-dlp` binaries — zero cloud uploads:

| Tool | What It Does |
| :--- | :--- |
| **Playlist Length & Study Calc** | Calculates total course duration at `1x`, `1.25x`, `1.5x`, `1.75x`, `2x`, estimates finish dates from daily study hours, and lets you queue any range. |
| **Transcript & Captions Extractor** | Extracts clean, timestamp-free text ready for **ChatGPT / Gemini / Claude**, or standard `.SRT` subtitle files in Arabic & English. |
| **Offline FFmpeg Converter + Target Size MB** | Extract MP3, convert to MP4/GIF, mute audio, change speed (`1.5x`/`2x`), trim clips, or **compress any video to exact `8 MB` (Discord), `16 MB` (WhatsApp), `25 MB` (Email), or Custom MB**. |
| **Lossless Video Merger** | Join 2+ videos into a single MP4 in seconds via FFmpeg stream copy — zero quality loss, zero re-encoding. |
| **HD Cover Grabber** | Fetch and save maximum-resolution (`maxresdefault`) thumbnails from any video URL. |
| **FFprobe Media Inspector** | Deep inspection of video/audio codecs, bitrate, resolution, FPS, duration, and stream metadata. |

---

## Download & Installation

### 1. Native Desktop App (Recommended)

Download the installer for your OS directly from [**GitHub Releases**](https://github.com/Itsmhmod/nazzel/releases/latest):

| Platform | Package | Architecture |
| :--- | :--- | :--- |
| **Windows** | `Nazzel-Setup.exe` (Installer) & `Nazzel-Portable.exe` | x64 |
| **macOS** | `Nazzel-macOS-arm64.dmg` (Apple Silicon) & `Nazzel-macOS-x64.dmg` (Intel) | ARM64 / x64 |
| **Linux** | `Nazzel-Linux-x64.AppImage` | x64 |

> **First-Run Note (Open-Source Unsigned Builds):**
> Because Nazzel is 100% free and open-source without a paid EV/Apple Developer signing certificate, Windows may show **SmartScreen** (*More info → Run anyway*) and macOS may show **Unidentified Developer** (*Right-click → Open*). Every release includes `DESKTOP_SHA256SUMS.txt` and `SHA256SUMS` for cryptographic verification.

---

### 2. Standalone CLI & Terminal TUI (Zero Node.js Required)

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/Itsmhmod/nazzel/main/install.ps1 | iex
```

**macOS & Linux (Bash / Zsh):**
```bash
curl -fsSL https://raw.githubusercontent.com/Itsmhmod/nazzel/main/install.sh | bash
```

---

## CLI & Terminal TUI

```bash
# Launch the local Desktop UI in your browser
nazzel ui

# Interactive Terminal UI (React + Ink)
nazzel https://www.youtube.com/watch?v=...

# Inspect & auto-repair managed binaries (yt-dlp, FFmpeg, FFprobe, Deno)
nazzel doctor
nazzel repair

# Check for & apply self-updates
nazzel update --check
nazzel update
```

---

## Running from Source

Requires **Node.js 22+**.

```bash
git clone https://github.com/Itsmhmod/nazzel.git
cd nazzel
npm ci
npm run build

# Launch the Native Electron Desktop App
npm run desktop
```

---

## Testing & Verification

Nazzel uses strict TypeScript, ESLint layer-boundary enforcement, Prettier formatting, and Vitest automated suites (**43 test files · 282 tests**):

```bash
npm run typecheck:all   # Strict TS check (source + tests)
npm run lint            # ESLint + architecture boundary rules
npm run format:check    # Prettier style verification
npm run test            # Unit + TUI + Integration test suites
npm run build           # Compile TypeScript + path aliases
npm run bundle          # Bundle standalone ESM for Node SEA
```

---

## Architecture

Nazzel follows a strict **4-layer Clean Architecture** enforced automatically via ESLint `no-restricted-imports`:

```text
nazzel/
├── electron/              # Native frameless Electron shell, Tray, native OS file/folder dialogs
├── website/               # Creative open-source Landing Page (auto-deployed to GitHub Pages)
├── docs/                  # Engineering reports, audit trees & visual assets
└── src/
    ├── cli/               # Commander entry point, CompositionRoot, exit codes
    ├── desktop/           # Local HTTP + SSE server, Desktop UI styles, HTML & client engine
    ├── tui/               # React + Ink interactive terminal screens & state machine
    ├── application/       # DownloadOrchestrator, QueueManager, LifecycleManager, Recovery, History
    ├── domain/            # Pure types, errors, events & constants (zero external dependencies)
    ├── infrastructure/    # YtDlpEngine, MediaToolsService, FfprobeRunner, Downloader, DependencyManager
    ├── config/            # Zod runtime schemas, defaults & cross-platform path resolution
    └── shared/            # Logger, retry, input sanitization & SemVer parser
```

---

## License

Released under the [**MIT License**](LICENSE).
Free, open-source, and local-first — built with ❤️ for people who value clean tools.

<div align="center">
  <br />
  <sub>If Nazzel saves you time, consider giving it a ⭐ on <a href="https://github.com/Itsmhmod/nazzel">GitHub</a>!</sub>
</div>
