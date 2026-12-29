<div align="center">
  <a href="https://github.com/Itsmhmod/nazzel">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg" />
      <img alt="Nazzel — Precision Open-Source Media Downloader & Offline FFmpeg Studio" src="docs/assets/banner-dark.svg" width="100%" />
    </picture>
  </a>

  <br /><br />

  <p>
    <a href="https://nazzel-web.vercel.app/">
      <img src="docs/assets/badge-website.svg" alt="Live Website" height="30" />
    </a>
    &nbsp;
    <a href="https://github.com/Itsmhmod/nazzel/releases">
      <img src="docs/assets/badge-download.svg" alt="Download Windows, macOS, Linux" height="30" />
    </a>
    &nbsp;
    <a href="LICENSE">
      <img src="docs/assets/badge-license.svg" alt="MIT License" height="30" />
    </a>
    &nbsp;
    <a href="https://github.com/Itsmhmod/nazzel/actions/workflows/ci.yml">
      <img src="https://github.com/Itsmhmod/nazzel/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI Status" height="26" />
    </a>
  </p>

  <p>
    <a href="https://nazzel-web.vercel.app/"><strong>Website</strong></a> &nbsp;·&nbsp;
    <a href="https://github.com/Itsmhmod/nazzel-android"><strong>Android App</strong></a> &nbsp;·&nbsp;
    <a href="#why-nazzel"><strong>Why Nazzel?</strong></a> &nbsp;·&nbsp;
    <a href="#media-tools-studio"><strong>Media Tools Studio</strong></a> &nbsp;·&nbsp;
    <a href="#visual-tour"><strong>Visual Tour</strong></a> &nbsp;·&nbsp;
    <a href="#download"><strong>Download</strong></a> &nbsp;·&nbsp;
    <a href="#-development"><strong>Build from Source</strong></a> &nbsp;·&nbsp;
    <a href="#-العربية"><strong>العربية</strong></a>
  </p>
</div>

<br />

<div align="center">
  <img src="docs/assets/screenshots/home-dark.png" alt="Nazzel Desktop App — Obsidian Dark" width="96%" />
  <p><sub><em>Nazzel Desktop App — Obsidian Dark · Press <code>Ctrl+V</code> anywhere to instantly analyze any link, or <code>Ctrl+K</code> for the Command Palette.</em></sub></p>
</div>

---

## Why Nazzel?

Most media downloaders force an ugly trade-off: shady web converters packed with popups and 720p caps, or raw terminal commands that require memorizing `yt-dlp` and `ffmpeg` flags.

**Nazzel** gives you the full power of `yt-dlp`, `FFmpeg`, `FFprobe`, and `Deno` inside a **fast, calm, frameless native desktop app** — with zero ads, zero telemetry, and zero terminal setup.

| Capability | **Nazzel** | Ad-Filled Web Sites | Raw CLI (`yt-dlp` / `ffmpeg`) |
| :--- | :---: | :---: | :---: |
| **4K / 2K / 1080p 60fps & Lossless FLAC / WAV** | **Yes** | Capped / Re-encoded | Yes (manual flags) |
| **Visual Playlist Manager (Range, Filter, Numbered Folders)** | **Yes** | Rarely / Broken | Manual scripting |
| **Offline FFmpeg Studio (Target MB, Merge, GIF, Trim, Probe)** | **6 Built-in Tools** | Upload limits & privacy risk | Complex commands |
| **Self-Healing Engine (SHA-256 Verified Auto-Install)** | **One-Click Auto-Fix** | N/A | Manual PATH setup |
| **SponsorBlock, Embedded Captions & Chapter Splitting** | **1-Click Toggles** | No | Manual flags |
| **Full Arabic RTL + 3 Harmonized Themes** | **Yes** | Broken layouts | No |
| **Ads, Trackers, Paywalls & Watermarks** | **Zero (MIT Open Source)** | Everywhere | Zero |

---

## Key Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1,000+ Supported Sites</h3>
      <p>Download <strong>4K / 2K / 1080p 60fps</strong> video or lossless audio (<code>MP3</code>, <code>M4A</code>, <code>FLAC</code>, <code>Opus</code>, <code>WAV</code>) from YouTube, TikTok, Instagram, X, Facebook, Vimeo, SoundCloud, and 1,000+ extractors — with real file sizes before you click download.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Power-User Playlist Manager</h3>
      <p>Select custom ranges (<code>From → To</code>), invert or reverse order, search by title, auto-create numbered folders (<code>01 - Title</code>) with a <strong>live save-path preview</strong>, copy selected URLs, and download in exact FIFO queue order.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Smart Automation, Clip Trimmer &amp; Queue Control</h3>
      <p>Cut exact segments with the <strong>Frame-Accurate Clip Trimmer</strong> (with automatic FFmpeg fallback), <strong>Schedule Queue</strong> for overnight downloads, auto-sync new episodes via <strong>Playlist Watchlist</strong>, cut sponsor ads via <strong>SponsorBlock</strong>, embed AR/EN captions, split chapters, and trigger <strong>After-Queue actions</strong> (<code>Alert</code>, <code>Sleep</code>, <code>Shutdown</code>).</p>
    </td>
    <td width="50%" valign="top">
      <h3>Self-Healing Cross-Platform Engine</h3>
      <p>Nazzel automatically installs and <strong>SHA-256 verifies</strong> <code>yt-dlp</code>, <code>FFmpeg</code>, <code>FFprobe</code>, and <code>Deno</code> on Windows, macOS, and Linux. If any dependency is missing or outdated, click <strong>Auto-Fix All</strong> inside <code>Settings → Engine &amp; Repair</code>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Fluid Motion & Keyboard-First UX</h3>
      <p>Designed like a native creative tool: GPU-accelerated sliding navigation, smooth open/close Command Palette (<code>Ctrl+K</code>), global <code>Ctrl+V</code> auto-analyze, drag-and-drop URLs, and full <code>prefers-reduced-motion</code> support.</p>
    </td>
    <td width="50%" valign="top">
      <h3>3 Harmonized Themes & Arabic RTL</h3>
      <p>Switch seamlessly between <strong>Obsidian Dark</strong>, <strong>Midnight Slate</strong>, and <strong>Snow Light</strong> with smooth surface cross-fades — plus first-class <strong>English (<code>LTR</code>)</strong> and <strong>Arabic (<code>العربية RTL</code>)</strong> with crisp Cairo typography.</p>
    </td>
  </tr>
</table>

---

## Media Tools Studio

Six built-in utilities right inside Nazzel — no web uploads, no watermarks, **100% local processing**.

| Tool | What It Does | Runs |
| :--- | :--- | :---: |
| **Playlist Calculator** | Computes total duration across `1x`, `1.25x`, `1.5x`, `1.75x`, and `2x` playback speeds, custom ranges, and daily study finish dates. | Local `yt-dlp` |
| **Transcript Extractor** | Extracts clean, timestamp-free text with **1-click AI Prompts** (Summarize, Key Takeaways, Study Quiz) for ChatGPT/Gemini or downloadable `.SRT` & `.TXT` subtitle files. | Local `yt-dlp` |
| **Offline FFmpeg Converter** | Extract MP3, compress to **Exact Target Size** (`8 MB Discord`, `16 MB WhatsApp`, `25 MB Email`, or custom MB), convert to MP4, create GIFs, mute, change speed (`1.5x` / `2.0x`), and trim clips. | **100% Offline** |
| **Lossless Video Merger** | Join 2 or more videos into a single MP4 in seconds with stream-copy (zero re-encoding, zero quality loss). | **100% Offline** |
| **HD Cover Grabber** | Fetch, preview, and save the highest-resolution cover art / thumbnail from any video URL. | Local |
| **FFprobe Media Inspector** | Inspect container format, resolution, video/audio codecs, bitrate, duration, and stream details of any local file. | **100% Offline** |

---

## Visual Tour

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Media Tools Studio (6 Offline Utilities)</strong><br /><br />
      <img src="docs/assets/screenshots/media-tools-studio.png" alt="Media Tools Studio" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Self-Healing Engine &amp; Auto-Repair</strong><br /><br />
      <img src="docs/assets/screenshots/settings-engine.png" alt="Engine & Auto-Repair" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>3 Harmonized Themes</strong><br /><br />
      <img src="docs/assets/screenshots/settings-themes.png" alt="3 Harmonized Themes" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Full Arabic RTL + Snow Light</strong><br /><br />
      <img src="docs/assets/screenshots/home-arabic-light.png" alt="Arabic RTL Snow Light" width="100%" />
    </td>
  </tr>
</table>

---

## Download

### Quick Install (One-Line · SHA-256 Verified)

**Windows (PowerShell):**
```powershell
irm https://nazzel-web.vercel.app/install.ps1 | iex
```

**macOS & Linux:**
```bash
curl -fsSL https://nazzel-web.vercel.app/install.sh | bash
```

### Direct Installers

Grab the native build for your operating system from **[GitHub Releases](https://github.com/Itsmhmod/nazzel/releases)**:

| Platform | Architecture | Package |
| :--- | :--- | :--- |
| **Windows** | `x64` | `Nazzel-Setup.exe` (Installer) · `Nazzel-Portable.exe` (Portable) |
| **macOS** | Apple Silicon (`arm64`) & Intel (`x64`) | `Nazzel-macOS-arm64.dmg` · `Nazzel-macOS-x64.dmg` |
| **Linux** | `x64` | `Nazzel-Linux-x64.AppImage` · `Nazzel-Linux-x64.deb` |
| **Android** | `arm64-v8a` & Universal | **[Nazzel Mobile (Kotlin + Compose)](https://github.com/Itsmhmod/nazzel-android/releases/latest)** |

> Every release includes `DESKTOP_SHA256SUMS.txt` so you can verify artifact integrity before running.

---

<details>
<summary><strong>Keyboard Shortcuts</strong></summary>

<br />

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + V` (anywhere) | Instantly paste & analyze a copied link |
| `Ctrl + K` | Open / close the Command Palette |
| `Enter` | Analyze URL / run active tool |
| `Esc` | Close Command Palette |

</details>

<details>
<summary><strong>Security & Privacy Architecture</strong></summary>

<br />

- **Zero Telemetry & Zero Ads** — Nazzel never phones home, tracks usage, or bundles adware.
- **Sandboxed Electron Renderer** — Runs with `contextIsolation: true`, `nodeIntegration: false`, and `sandbox: true`.
- **Authenticated Loopback Backend** — The local desktop server binds strictly to `127.0.0.1` and requires a per-session random `X-Nazzel-Token`.
- **Safe Process Execution** — Every external binary runs with `shell: false`, explicit argument arrays, and `--` option-injection sentinels.
- **Output Path Confinement** — All file outputs are canonicalized and confined to authorized directories.
- **SHA-256 Verified Tools** — Auto-downloaded engine binaries are checksum-verified before activation. See [SECURITY.md](SECURITY.md) for full details.

</details>

<details id="-development">
<summary><strong>Development, Testing & Local Packaging</strong></summary>

<br />

Requires **Node.js 22+**.

```bash
# Clone & run locally
git clone https://github.com/Itsmhmod/nazzel.git
cd nazzel
npm ci
npm run build
npm run desktop
```

```bash
# Full verification suite
npm run typecheck:all
npm run lint
npm run format:check
npm test
```

```bash
# Build native desktop installers locally
npm run pack:win    # Windows NSIS Installer + Portable (.exe)
npm run pack:mac    # macOS Apple Silicon + Intel (.dmg)
npm run pack:linux  # Linux AppImage + .deb
```

### Project Structure

```text
electron/           # Frameless Electron shell, system tray, native OS file/folder dialogs
src/
  desktop/          # CompositionRoot, loopback HTTP + SSE server, UI & motion system
  application/      # DownloadOrchestrator, QueueManager, LifecycleManager, Recovery, History
  domain/           # Pure types, errors, events, constants (zero external dependencies)
  infrastructure/   # YtDlpEngine, MediaToolsService, FfprobeRunner, Downloader, DependencyManager
  config/           # Zod schema, defaults, path resolution
  shared/           # Logger, retry, sanitize, semver, version
tests/              # Unit, architecture, lifecycle & integration test suite (Vitest)
```

</details>

<details id="-العربية">
<summary><strong>نبذة سريعة بالعربية (Arabic Overview)</strong></summary>

<br />

<div dir="rtl" align="right">

**نزّل (Nazzel)** هو تطبيق سطح مكتب مجاني ومفتوح المصدر لـ **Windows** و**macOS** و**Linux** لتحميل الفيديوهات وقوائم التشغيل والصوتيات بأعلى جودة (**4K / 2K / 1080p 60fps** وصوت **MP3 / FLAC / WAV**) من أكثر من **1,000 موقع** بدون إعلانات أو حدود.

- **مدير قوائم تشغيل متقدم**: تحديد نطاق (`من → إلى`)، بحث بالعنوان، إنشاء مجلدات مرقّمة تلقائيًا (`01 - العنوان`)، وتحميل بنفس الترتيب.
- **استوديو أدوات وسائط مدمج (6 أدوات بدون إنترنت)**: حاسبة مدة قوائم التشغيل وجدول المذاكرة، استخراج النصوص والترجمة (`.SRT` ونص نظيف للذكاء الاصطناعي)، محول FFmpeg بضغط لحجم ميجا محدد (`8 MB ديسكورد` / `16 MB واتساب`)، دمج الفيديوهات بدون فقدان جودة، تحميل صور الغلاف HD، وفاحص FFprobe.
- **دعم عربي كامل (`RTL`) و3 ثيمات متناسقة**: تبديل فوري بين الوضع الداكن والأزرق الليلي والفاتح، مع محرك ذاتي الإصلاح بضغطة زر.

</div>

</details>

---

## Support Nazzel

**Nazzel** is built with care and shared **100% free & open source** — no ads, no paywalls, no tracking.

If Nazzel saves you time, you can support ongoing development directly:

| Method | Network / Region | Address / Details |
| :--- | :---: | :--- |
| **Binance Pay (UID)** | Global (`0%` fees) | `1079524436` |
| **USDT** | Tron (`TRC20`) | `TCoBzcbrR2a8DzWbQvijCUDJoSMzxZ3DyP` |
| **USDT / BNB / ETH** | BNB Smart Chain (`BEP20`) | `0x1a729f200d2cc4c81ac6fc76c30fd7f78d924f0c` |
| **Bitcoin (BTC)** | Bitcoin Mainnet | `16S4ebN5KLDMfG6CCr7vCwvWeSgQNMjD2Q` |

Or visit the dedicated Support page at **[nazzel-web.vercel.app/support](https://nazzel-web.vercel.app/support)** — and giving the repo a **Star** helps even more people discover ad-free open-source tools!

---

<div align="center">
  <p><strong>Built for creators, learners &amp; power users everywhere.</strong></p>
  <p>
    <a href="CONTRIBUTING.md">Contributing</a> &nbsp;·&nbsp;
    <a href="CHANGELOG.md">Changelog</a> &nbsp;·&nbsp;
    <a href="SECURITY.md">Security</a> &nbsp;·&nbsp;
    <a href="LICENSE">MIT License</a>
  </p>
</div>
