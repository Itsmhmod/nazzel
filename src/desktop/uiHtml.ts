import { DESKTOP_UI_STYLES } from './uiStyles.js';
import { renderDesktopClientScript } from './uiClientScript.js';

export function renderDesktopAppHtml(token: string, version: string): string {
  const script = renderDesktopClientScript(token, version);

  return `<!DOCTYPE html>
<html lang="en" data-theme="obsidian">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#09090b" />
  <title>Nazzel</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="shortcut icon" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>${DESKTOP_UI_STYLES}</style>
</head>
<body>
  <!-- Native Electron Frameless Titlebar (hidden in browser mode) -->
  <header class="titlebar" id="desktopTitlebar">
    <div class="tb-brand">
      <svg width="16" height="16" viewBox="0 0 64 64" fill="none"><rect x="2" y="2" width="60" height="60" rx="16" fill="var(--cta-bg)"/><path d="M32 16v22" stroke="var(--cta-text)" stroke-width="5" stroke-linecap="round"/><path d="M22 30l10 10 10-10" stroke="var(--cta-text)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 47h28" stroke="var(--cta-text)" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="16" r="4.5" fill="#38bdf8"/></svg>
      <span>Nazzel</span>
    </div>
    <div class="tb-controls">
      <button class="tb-btn" id="winMinBtn" title="Minimize"><svg width="12" height="12" viewBox="0 0 12 12"><line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" stroke-width="1.4"/></svg></button>
      <button class="tb-btn" id="winMaxBtn" title="Maximize"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
      <button class="tb-btn close" id="winCloseBtn" title="Close"><svg width="12" height="12" viewBox="0 0 12 12"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5" stroke="currentColor" stroke-width="1.4"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5" stroke="currentColor" stroke-width="1.4"/></svg></button>
    </div>
  </header>

  <div class="canvas-bg"></div>
  <div class="drop-veil" id="dropVeil" data-i18n="dropHint">Drop a link anywhere to analyze</div>
  <div class="toasts" id="toasts"></div>

  <!-- Floating Active Downloads Mini-Bar -->
  <div class="mini-bar" id="miniBar">
    <span class="spin" style="color:var(--accent)"></span>
    <span id="miniBarText" style="font-size:12.5px;font-weight:600;white-space:nowrap">1 active · 0%</span>
    <div class="mini-track"><div class="mini-fill" id="miniBarFill" style="width:0%"></div></div>
    <span id="miniBarSpeed" style="font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums"></span>
    <button class="btn btn-cta btn-sm" style="height:28px;border-radius:999px" id="miniBarOpenBtn" data-i18n="navQueue">Queue</button>
  </div>

  <!-- Smart Clipboard Watcher Floating Pill -->
  <div class="clip-bar" id="clipBar">
    <span class="h-dot ok" style="width:7px;height:7px;flex-shrink:0"></span>
    <div style="min-width:0;flex:1">
      <div style="font-size:12px;font-weight:700" data-i18n="clipDetectedLbl">Video link copied</div>
      <div id="clipBarUrl" dir="ltr" style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px"></div>
    </div>
    <button class="btn btn-cta btn-sm" style="height:28px;border-radius:999px" id="clipBarAnalyzeBtn" data-i18n="analyze">Analyze</button>
    <button class="btn btn-ghost btn-icon" style="width:26px;height:26px" id="clipBarDismissBtn" title="Dismiss">×</button>
  </div>

  <!-- Command Palette (Ctrl+K) -->
  <div class="cmd-bg" id="cmdBackdrop">
    <div class="cmd-box">
      <input id="cmdInput" class="cmd-search" type="text" data-i18n-ph="cmdPh" placeholder="Search commands, views, or themes..." autocomplete="off" />
      <div class="cmd-items" id="cmdList"></div>
    </div>
  </div>

  <div class="shell">
    <!-- 68px Precision Icon Rail -->
    <aside class="rail">
      <div class="rail-logo" id="railLogoBtn" title="Nazzel">
        <svg width="21" height="21" viewBox="0 0 64 64" fill="none"><path d="M32 14v24" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><path d="M20 29l12 12 12-12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 49h32" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><circle cx="50" cy="14" r="5" fill="#38bdf8"/></svg>
      </div>

      <nav class="rail-nav" id="railNav">
        <span class="rail-indicator" id="railIndicator" aria-hidden="true"></span>
        <button class="rail-btn active" data-view="download">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span class="rail-tip" data-i18n="navDownload">Download</span>
        </button>

        <button class="rail-btn" data-view="queue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          <span class="rail-badge" id="queuePill" style="display:none">0</span>
          <span class="rail-tip" data-i18n="navQueue">Queue</span>
        </button>

        <button class="rail-btn" data-view="tools">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>
          <span class="rail-tip" data-i18n="navTools">Tools</span>
        </button>

        <button class="rail-btn" data-view="history">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
          <span class="rail-tip" data-i18n="navHistory">History</span>
        </button>

        <button class="rail-btn" data-view="settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          <span class="rail-tip" data-i18n="navSettings">Settings</span>
        </button>
      </nav>

      <div class="rail-bottom">
        <button class="rail-btn" id="openCmdBtn" style="width:36px;height:36px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span class="rail-tip">Ctrl + K</span>
        </button>
        <button class="rail-btn" id="cycleThemeBtn" style="width:36px;height:36px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          <span class="rail-tip" id="themeTip">Theme: Obsidian</span>
        </button>
        <button class="rail-lang" id="langToggleBtn" title="Switch Language">AR</button>
        <button class="health-dot-btn" id="healthCard" data-i18n-title="engineHealthTip" title="Engine Health">
          <span class="h-dot" id="healthDot"></span>
          <span class="rail-tip" data-i18n="engineHealthTip">Engine Health</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace -->
    <main class="workspace">
      <!-- Quiet In-App Update Banner (auto-shown only when newer release exists) -->
      <div class="update-banner" id="updateBanner">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span class="tag t-accent">NEW</span>
          <span id="updateBannerText" style="font-size:12.5px;font-weight:600"></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <a class="btn btn-cta btn-sm" style="height:28px;text-decoration:none" href="https://github.com/Itsmhmod/nazzel/releases/latest" target="_blank" rel="noopener" data-i18n="downloadUpdateBtn">Download Update</a>
          <button class="btn btn-ghost btn-icon" style="width:26px;height:26px" id="dismissUpdateBtn" title="Dismiss">×</button>
        </div>
      </div>

      <!-- DOWNLOAD VIEW -->
      <section class="view active" id="view-download">
        <div class="hero-center">
          <div class="hero-spotlight"></div>
          <div class="hero-head">
            <div class="brand-lockup" dir="ltr">
              <div class="brand-mark-lg">
                <svg width="28" height="28" viewBox="0 0 64 64" fill="none"><path d="M32 14v24" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><path d="M20 29l12 12 12-12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 49h32" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><circle cx="50" cy="14" r="5" fill="#38bdf8"/></svg>
              </div>
              <h1 class="brand-wordmark">Nazzel</h1>
            </div>
            <div class="brand-meta-row">
              <span class="hero-kicker"><span class="k-dot"></span><span id="brandVer">v0.1.1</span> · <span data-i18n="openSourceBadge">Open Source</span></span>
            </div>
            <p class="hero-sub" data-i18n="heroSub">Download videos, playlists &amp; audio from YouTube, TikTok, X, Instagram &amp; 1,000+ sites</p>
          </div>

          <div id="singleBox">
            <div class="cmd-bar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--dim);flex-shrink:0"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <input id="urlInput" class="cmd-bar-input" type="text" dir="ltr" data-i18n-ph="urlPh" placeholder="Paste a video or playlist link..." autocomplete="off" />
              <span class="kbd" id="urlKbdHint">Ctrl+V</span>
              <span class="platform-chip" id="platformPill"></span>
              <button class="btn btn-ghost btn-sm" id="pasteBtn" data-i18n="paste">Paste</button>
              <button class="btn btn-ghost btn-sm" id="clearUrlBtn" style="display:none" data-i18n="clearBtn">Clear</button>
              <button class="btn btn-cta" id="analyzeBtn"><span data-i18n="analyze">Analyze</span></button>
            </div>
          </div>

          <div id="batchBox" style="display:none">
            <div class="panel">
              <textarea id="batchInput" class="batch-area" dir="ltr" data-i18n-ph="batchPh" placeholder="Paste multiple URLs — one per line..."></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:10px">
                <select id="batchPreset">
                  <option value="best" data-i18n="qBest">Best Video + Audio</option>
                  <option value="1080p">1080p Full HD</option>
                  <option value="720p">720p HD</option>
                  <option value="audio" data-i18n="qAudio">Audio Only</option>
                </select>
                <button class="btn btn-cta" style="height:36px" id="batchStartBtn" data-i18n="queueAllBtn">Queue All Links</button>
              </div>
            </div>
          </div>

          <div class="hero-toolbar">
            <div class="seg">
              <button class="seg-item active" data-input-mode="single" data-i18n="modeSingle">Single / Playlist</button>
              <button class="seg-item" data-input-mode="batch" data-i18n="modeBatch">Multiple Links</button>
            </div>
            <div class="toolbar-actions">
              <button class="rules-summary-btn" id="openRulesFromHomeBtn" data-i18n-title="formatRulesTip" title="Configure default format, subtitles & speed">
                <span class="rs-lbl" data-i18n="formatLbl">Format:</span>
                <span id="homeRulesSummary">MP4 / MP3</span>
              </button>
              <button class="btn btn-sm" id="openDownloadsBtn" data-i18n-title="openDownloadsTip" title="Open where downloaded files are saved">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                <span data-i18n="openDownloadsBtn">Saved Files</span>
              </button>
            </div>
          </div>

          <div class="platforms-strip" id="platformsStrip">
            <span class="plat-pill">YouTube</span>
            <span class="plat-pill">Playlists</span>
            <span class="plat-pill">TikTok</span>
            <span class="plat-pill">Instagram</span>
            <span class="plat-pill">X / Twitter</span>
            <span class="plat-pill">Facebook</span>
            <span class="plat-pill">Vimeo</span>
            <span class="plat-pill" data-i18n="moreSitesPill">+1,000 sites</span>
          </div>

          <div class="home-footer-pill" id="homeFooter">
            <span class="home-footer-item"><span class="h-dot ok" style="width:7px;height:7px"></span><span id="homeEngineStatus" data-i18n="engineReadyShort">Engine Ready</span></span>
            <span>·</span>
            <span class="home-footer-item" dir="ltr"><span class="kbd">Ctrl+K</span> <span data-i18n="cmdHintShort">Commands</span></span>
          </div>
        </div>

        <div id="previewArea"></div>
      </section>

      <!-- QUEUE VIEW -->
      <section class="view" id="view-queue">
        <div class="page-top">
          <div>
            <h1 class="page-title" data-i18n="queueTitle">Queue</h1>
            <p class="page-sub" id="queueThroughput">Idle · Ready for downloads</p>
          </div>
          <div class="queue-bulk">
            <div class="sched-pill" id="scheduleWrap">
              <input id="scheduleTimeInput" type="time" class="sched-input" title="Start queue at specific time" />
              <button class="btn btn-sm" id="scheduleSetBtn" style="height:26px;padding:0 9px;font-size:11.5px" data-i18n="scheduleSetBtn">Schedule</button>
              <button class="btn btn-ghost btn-icon" id="scheduleClearBtn" style="display:none;width:24px;height:24px" title="Cancel schedule">×</button>
            </div>
            <select id="afterQueueSelect" style="height:32px;padding:0 10px;font-size:12px" data-i18n-title="afterQueueTip" title="Action when all downloads finish">
              <option value="none" data-i18n="aqNone">After Queue: Nothing</option>
              <option value="notify" data-i18n="aqNotify">After Queue: Alert</option>
              <option value="sleep" data-i18n="aqSleep">After Queue: Sleep PC</option>
              <option value="shutdown" data-i18n="aqShutdown">After Queue: Shutdown (30s)</option>
            </select>
            <button class="btn btn-sm" id="pauseAllBtn" style="display:none" data-i18n="pauseAll">Pause All</button>
            <button class="btn btn-sm" id="resumeAllBtn" style="display:none" data-i18n="resumeAll">Resume All</button>
            <button class="btn btn-sm" id="retryFailedBtn" style="display:none" data-i18n="retryFailed">Retry Failed</button>
            <button class="btn btn-danger btn-sm" id="cancelAllBtn" style="display:none" data-i18n="cancelAll">Cancel All</button>
            <button class="btn btn-sm" id="clearFinishedBtn" data-i18n="clearFinished">Clear Finished</button>
          </div>
        </div>
        <div id="scheduleBanner" class="update-banner" style="margin-bottom:14px"></div>
        <div id="queueList"></div>
        <div id="watchlistArea" style="margin-top:18px"></div>
      </section>

      <!-- TOOLS VIEW (Studio Bento Hub) -->
      <section class="view" id="view-tools">
        <div class="page-top" style="margin-bottom:16px">
          <div>
            <h1 class="page-title" data-i18n="toolsTitle">Media Tools Studio</h1>
            <p class="page-sub" data-i18n="toolsDesc">Built-in offline utilities powered by FFmpeg, FFprobe &amp; yt-dlp</p>
          </div>
        </div>

        <!-- 6-Card Bento Tool Launcher (3x2) -->
        <div class="tools-deck">
          <button class="tool-card active" data-tool-tab="calc">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabCalc">Playlist Calc</div>
              <div class="tool-card-sub" data-i18n="cardCalcSub">Duration, speeds &amp; study plan</div>
            </div>
          </button>

          <button class="tool-card" data-tool-tab="transcript">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabTranscript">Transcript</div>
              <div class="tool-card-sub" data-i18n="cardTranscriptSub">Clean text for AI &amp; .SRT</div>
            </div>
          </button>

          <button class="tool-card" data-tool-tab="ffmpeg">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabFfmpeg">Converter</div>
              <div class="tool-card-sub" data-i18n="cardFfmpegSub">MP3, exact MB, GIF &amp; trim</div>
            </div>
          </button>

          <button class="tool-card" data-tool-tab="merge">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="8" height="16" rx="1.5"/><rect x="14" y="4" width="8" height="16" rx="1.5"/><path d="M10 12h4"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabMerge">Merge Videos</div>
              <div class="tool-card-sub" data-i18n="cardMergeSub">Lossless instant join</div>
            </div>
          </button>

          <button class="tool-card" data-tool-tab="thumb">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabThumb">HD Cover</div>
              <div class="tool-card-sub" data-i18n="cardThumbSub">Extract max-res thumbnails</div>
            </div>
          </button>

          <button class="tool-card" data-tool-tab="probe">
            <div class="tool-card-top">
              <div class="tool-icon-box">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              </div>
              <span class="tool-active-dot"></span>
            </div>
            <div>
              <div class="tool-card-title" data-i18n="tabProbe">Inspector</div>
              <div class="tool-card-sub" data-i18n="cardProbeSub">Codecs, bitrate &amp; streams</div>
            </div>
          </button>
        </div>

        <!-- 1: PLAYLIST CALCULATOR -->
        <div class="tool-pane active" id="tool-calc">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="calcStageTitle">YouTube Playlist Length Calculator</div>
                  <div class="stage-sub" data-i18n="calcStageSub">Compute total duration, playback speeds (1x–2x), daily study finish date &amp; queue any range</div>
                </div>
              </div>
              <span class="tag t-neutral">yt-dlp</span>
            </div>

            <div class="cmd-bar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--dim);flex-shrink:0"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <input id="calcUrlInput" class="cmd-bar-input" type="text" dir="ltr" data-i18n-ph="calcPh" placeholder="Paste any YouTube playlist URL..." autocomplete="off" />
              <button class="btn btn-ghost btn-sm" id="calcPasteBtn" data-i18n="paste">Paste</button>
              <button class="btn btn-cta" id="calcRunBtn" data-i18n="calcBtn">Calculate</button>
            </div>

            <div class="tool-hints">
              <span class="tool-hint-pill" data-i18n="hintSpeeds">1x · 1.25x · 1.5x · 1.75x · 2x speeds</span>
              <span class="tool-hint-pill" data-i18n="hintRange">Custom video range (From → To)</span>
              <span class="tool-hint-pill" data-i18n="hintStudy">Daily study schedule estimator</span>
            </div>
          </div>
          <div id="calcResultArea" style="margin-top:14px"></div>
        </div>

        <!-- 2: TRANSCRIPT & CAPTIONS EXTRACTOR -->
        <div class="tool-pane" id="tool-transcript">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="trStageTitle">Transcript &amp; Captions Extractor</div>
                  <div class="stage-sub" data-i18n="trStageSub">Extract clean text (ready for ChatGPT/Gemini) or .SRT subtitles from any YouTube video</div>
                </div>
              </div>
              <select id="trLangSelect" style="height:32px;font-size:12px">
                <option value="en.*,ar.*" data-i18n="subEnAr">English &amp; Arabic</option>
                <option value="ar.*" data-i18n="subAr">Arabic Only</option>
                <option value="en.*" data-i18n="subEn">English Only</option>
              </select>
            </div>

            <div class="cmd-bar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--dim);flex-shrink:0"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              <input id="trUrlInput" class="cmd-bar-input" type="text" dir="ltr" data-i18n-ph="trPh" placeholder="Paste any YouTube video URL..." autocomplete="off" />
              <button class="btn btn-ghost btn-sm" id="trPasteBtn" data-i18n="paste">Paste</button>
              <button class="btn btn-cta" id="trRunBtn" data-i18n="trRunBtn">Extract Text</button>
            </div>
          </div>
          <div id="trResultArea" style="margin-top:14px"></div>
        </div>

        <!-- 3: OFFLINE FFMPEG CONVERTER -->
        <div class="tool-pane" id="tool-ffmpeg">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="ffmpegStageTitle">Offline FFmpeg Converter</div>
                  <div class="stage-sub" data-i18n="ffmpegStageSub">Convert, compress, extract audio, mute, create GIFs or change playback speed locally</div>
                </div>
              </div>
              <span class="tag t-ok" data-i18n="offlineBadge">100% Offline</span>
            </div>

            <input id="toolInputPath" type="hidden" />
            <div class="file-dropzone" id="browseToolFileBtn" role="button" tabindex="0">
              <div class="dropzone-main">
                <div class="dropzone-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>
                </div>
                <div style="min-width:0;flex:1">
                  <div class="dropzone-title" id="toolFileTitle" data-i18n="srcFilePh">Choose a local video or audio file...</div>
                  <div class="dropzone-path" id="toolFileSub" dir="ltr" data-i18n="dropzoneHint">MP4, MKV, WebM, MOV, MP3, WAV, M4A</div>
                </div>
              </div>
              <span class="btn btn-sm" data-i18n="browseFile">Browse File...</span>
            </div>

            <div class="op-grid">
              <button class="op-card tool-op active" data-tool-op="to-mp3">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                  <span class="tag t-warn">MP3</span>
                </div>
                <div><div class="op-card-name" data-i18n="opMp3">Extract MP3</div><div class="op-card-sub" data-i18n="opMp3Sub">High quality VBR</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="compress">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                  <span class="tag t-accent">720P</span>
                </div>
                <div><div class="op-card-name" data-i18n="opCompress">Compress</div><div class="op-card-sub" data-i18n="opCompressSub">WhatsApp / Discord</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="to-mp4">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/></svg>
                  <span class="tag t-ok">MP4</span>
                </div>
                <div><div class="op-card-name" data-i18n="opMp4">To MP4</div><div class="op-card-sub" data-i18n="opMp4Sub">H.264 + AAC</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="to-gif">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                  <span class="tag t-neutral">GIF</span>
                </div>
                <div><div class="op-card-name" data-i18n="opGif">Create GIF</div><div class="op-card-sub" data-i18n="opGifSub">12fps clip</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="mute">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                  <span class="tag t-err">MUTE</span>
                </div>
                <div><div class="op-card-name" data-i18n="opMute">Mute Video</div><div class="op-card-sub" data-i18n="opMuteSub">Lossless strip</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="speed-1.5x">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="13 19 22 12 13 5 13 19"/><polygon points="2 19 11 12 2 5 2 19"/></svg>
                  <span class="tag t-accent">1.5X</span>
                </div>
                <div><div class="op-card-name" data-i18n="opSpeed15">Speed 1.5x</div><div class="op-card-sub" data-i18n="opSpeedSub">Video + audio</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="speed-2x">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="13 19 22 12 13 5 13 19"/><polygon points="2 19 11 12 2 5 2 19"/></svg>
                  <span class="tag t-neutral">2.0X</span>
                </div>
                <div><div class="op-card-name" data-i18n="opSpeed20">Speed 2.0x</div><div class="op-card-sub" data-i18n="opSpeedSub">Video + audio</div></div>
              </button>

              <button class="op-card tool-op" data-tool-op="target-size">
                <div class="op-card-top">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>
                  <span class="tag t-ok">MB</span>
                </div>
                <div><div class="op-card-name" data-i18n="opTargetSize">Target Size</div><div class="op-card-sub" data-i18n="opTargetSizeSub">Exact Discord / WA MB</div></div>
              </button>
            </div>

            <div class="target-size-bar" id="targetSizeBar">
              <div class="target-size-inner">
                <span style="font-size:12px;color:var(--muted);font-weight:600" data-i18n="targetMbLbl">Target Size:</span>
                <button class="btn btn-sm" data-target-mb="8">8 MB (Discord)</button>
                <button class="btn btn-sm" data-target-mb="16">16 MB (WhatsApp)</button>
                <button class="btn btn-sm" data-target-mb="25">25 MB (Email)</button>
                <div style="display:flex;align-items:center;gap:5px">
                  <input id="toolTargetMb" type="number" min="1" max="2000" value="10" style="width:74px;height:32px;text-align:center" />
                  <span style="font-size:12px;color:var(--muted);font-weight:600">MB</span>
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border);flex-wrap:wrap">
              <div style="display:flex;gap:8px;align-items:center">
                <span style="font-size:12px;color:var(--muted);font-weight:600" data-i18n="trimShort">Trim:</span>
                <input id="toolStart" type="text" dir="ltr" placeholder="00:00" style="width:92px" />
                <span class="rtl-flip" style="color:var(--dim)">→</span>
                <input id="toolEnd" type="text" dir="ltr" placeholder="00:30" style="width:92px" />
              </div>
              <button class="btn btn-cta" style="height:36px" id="runMediaToolBtn" data-i18n="runConvert">Run Conversion</button>
            </div>
          </div>
          <div id="toolResultArea" style="margin-top:14px"></div>
        </div>

        <!-- 4: LOSSLESS VIDEO MERGER -->
        <div class="tool-pane" id="tool-merge">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="4" width="8" height="16" rx="1.5"/><rect x="14" y="4" width="8" height="16" rx="1.5"/><path d="M10 12h4"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="mergeStageTitle">Lossless Video Merger</div>
                  <div class="stage-sub" data-i18n="mergeStageSub">Join 2 or more videos into a single MP4 in seconds with zero quality loss</div>
                </div>
              </div>
              <span class="tag t-ok" data-i18n="offlineBadge">100% Offline</span>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div style="display:flex;gap:8px">
                <button class="btn" id="mergeAddFilesBtn" data-i18n="mergeAddBtn">Add Videos...</button>
                <button class="btn btn-ghost btn-sm" id="mergeClearBtn" data-i18n="clearBtn">Clear</button>
              </div>
              <button class="btn btn-cta" style="height:36px" id="mergeRunBtn" data-i18n="mergeRunBtn">Merge Videos</button>
            </div>

            <div id="mergeFilesList"></div>
          </div>
          <div id="mergeResultArea" style="margin-top:14px"></div>
        </div>

        <!-- 5: HD COVER GRABBER -->
        <div class="tool-pane" id="tool-thumb">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="thumbStageTitle">HD Cover &amp; Thumbnail Grabber</div>
                  <div class="stage-sub" data-i18n="thumbStageSub">Fetch and save the highest-resolution cover image from any YouTube, TikTok or Vimeo link</div>
                </div>
              </div>
              <span class="tag t-neutral">Max-Res</span>
            </div>

            <div class="cmd-bar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--dim);flex-shrink:0"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <input id="thumbUrlInput" class="cmd-bar-input" type="text" dir="ltr" data-i18n-ph="thumbPh" placeholder="Paste any video URL to grab its HD cover..." autocomplete="off" />
              <button class="btn btn-ghost btn-sm" id="thumbPasteBtn" data-i18n="paste">Paste</button>
              <button class="btn btn-cta" id="thumbFetchBtn" data-i18n="fetchThumb">Extract Cover</button>
            </div>
          </div>
          <div id="thumbResultArea" style="margin-top:14px"></div>
        </div>

        <!-- 4: FFPROBE INSPECTOR -->
        <div class="tool-pane" id="tool-probe">
          <div class="tool-stage">
            <div class="stage-head">
              <div class="stage-head-left">
                <div class="tool-icon-box" style="background:var(--surface-2)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div>
                  <div class="stage-title" data-i18n="probeStageTitle">FFprobe Media Inspector</div>
                  <div class="stage-sub" data-i18n="probeStageSub">Inspect container format, video/audio codecs, resolution, bitrate &amp; stream metadata</div>
                </div>
              </div>
              <span class="tag t-neutral">FFprobe</span>
            </div>

            <input id="probeFilePath" type="hidden" />
            <div class="file-dropzone" id="browseProbeBtn" role="button" tabindex="0">
              <div class="dropzone-main">
                <div class="dropzone-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div style="min-width:0;flex:1">
                  <div class="dropzone-title" id="probeFileTitle" data-i18n="srcFilePh">Choose a local video or audio file...</div>
                  <div class="dropzone-path" id="probeFileSub" dir="ltr" data-i18n="probeDropHint">Select any media file to inspect technical specs</div>
                </div>
              </div>
              <div style="display:flex;gap:8px;align-items:center">
                <span class="btn btn-sm" data-i18n="browseFile">Browse File...</span>
                <button class="btn btn-cta btn-sm" style="height:32px" id="runProbeBtn" data-i18n="inspectBtn">Inspect</button>
              </div>
            </div>
          </div>
          <div id="probeResultArea" style="margin-top:14px"></div>
        </div>
      </section>

      <!-- HISTORY VIEW -->
      <section class="view" id="view-history">
        <div class="page-top">
          <div>
            <h1 class="page-title" data-i18n="historyTitle">History</h1>
            <p class="page-sub" data-i18n="historyDesc">Downloads, storage stats, and quick playback</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="historySearch" type="text" style="width:220px" data-i18n-ph="histSearchPh" placeholder="Search title or URL..." />
            <button class="btn btn-danger btn-sm" id="clearHistoryBtn" data-i18n="clearAll">Clear All</button>
          </div>
        </div>

        <div class="metrics-bar">
          <div class="metric-cell"><div class="metric-k" data-i18n="statTotalLbl">Total Downloads</div><div class="metric-v" id="statTotal">0</div></div>
          <div class="metric-cell"><div class="metric-k" data-i18n="statSavedLbl">Media Saved</div><div class="metric-v" id="statSaved">—</div></div>
          <div class="metric-cell"><div class="metric-k" data-i18n="statActiveLbl">Active Jobs</div><div class="metric-v" id="statActive">0</div></div>
          <div class="metric-cell"><div class="metric-k" data-i18n="statRateLbl">Success Rate</div><div class="metric-v" id="statRate">—</div></div>
        </div>

        <div class="seg" style="margin-bottom:14px">
          <button class="seg-item active" data-hf="all" data-i18n="filterAll">All</button>
          <button class="seg-item" data-hf="completed" data-i18n="filterDone">Completed</button>
          <button class="seg-item" data-hf="failed" data-i18n="filterFail">Failed</button>
          <button class="seg-item" data-hf="cancelled" data-i18n="filterCancel">Cancelled</button>
        </div>

        <div class="list-frame" id="historyList"></div>
      </section>

      <!-- SETTINGS VIEW (Unified 4-Tab Control Center) -->
      <section class="view" id="view-settings">
        <div class="page-top" style="margin-bottom:16px">
          <div>
            <h1 class="page-title" data-i18n="settingsTitle">Settings</h1>
            <p class="page-sub" data-i18n="settingsDesc">General storage, appearance, download rules &amp; auto-repair engine</p>
          </div>
          <div class="seg">
            <button class="seg-item active" data-settings-tab="general" data-i18n="stGeneral">General</button>
            <button class="seg-item" data-settings-tab="appearance" data-i18n="stAppearance">Appearance</button>
            <button class="seg-item" data-settings-tab="rules" data-i18n="stRules">Download Rules</button>
            <button class="seg-item" data-settings-tab="engine" data-i18n="stEngine">Engine &amp; Repair</button>
          </div>
        </div>

        <!-- TAB 1: GENERAL & STORAGE -->
        <div class="settings-pane active" id="st-general">
          <div class="pref-group">
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="outputFolderLbl">Output Folder</div>
                <div class="pref-hint" data-i18n="outputFolderHint">Where videos, playlists, and audio files are saved</div>
              </div>
              <div class="pref-ctrl" style="width:440px;max-width:58%">
                <input id="cfgOutputDir" type="text" dir="ltr" style="flex:1;min-width:0" />
                <button class="btn btn-sm" id="browseFolderBtn" data-i18n="browse">Browse</button>
                <button class="btn btn-sm" id="settingsOpenFolderBtn" data-i18n="openBtn">Open</button>
              </div>
            </div>

            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="defaultQualityLbl">Default Quality</div>
                <div class="pref-hint" data-i18n="defaultQualityHint">Used for quick downloads and CLI</div>
              </div>
              <div class="pref-ctrl">
                <select id="cfgPreferredFormat">
                  <option value="bestvideo+bestaudio/best" data-i18n="qBest">Best Video + Audio</option>
                  <option value="bestvideo[height<=1080]+bestaudio/best[height<=1080]">1080p Full HD</option>
                  <option value="bestvideo[height<=720]+bestaudio/best[height<=720]">720p HD</option>
                  <option value="bestaudio/best" data-i18n="qAudio">Audio Only</option>
                </select>
              </div>
            </div>

            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="concurrencyLbl">Concurrent Downloads</div>
                <div class="pref-hint" data-i18n="concurrencyHint">Simultaneous active downloads (1–5)</div>
              </div>
              <div class="seg" id="cfgConcurrencySeg">
                <button class="seg-item" data-conc="1">1</button>
                <button class="seg-item" data-conc="2">2</button>
                <button class="seg-item" data-conc="3">3</button>
                <button class="seg-item" data-conc="4">4</button>
                <button class="seg-item" data-conc="5">5</button>
              </div>
              <input id="cfgConcurrency" type="hidden" value="2" />
            </div>

            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="retriesLbl">Max Retries</div>
                <div class="pref-hint" data-i18n="retriesHint">Automatic recovery attempts on network errors</div>
              </div>
              <div class="seg" id="cfgRetriesSeg">
                <button class="seg-item" data-ret="0">0</button>
                <button class="seg-item" data-ret="1">1</button>
                <button class="seg-item" data-ret="3">3</button>
                <button class="seg-item" data-ret="5">5</button>
                <button class="seg-item" data-ret="10">10</button>
              </div>
              <input id="cfgMaxRetries" type="hidden" value="3" />
            </div>

            <div class="pref-row" style="justify-content:flex-end;background:var(--input-bg)">
              <button class="btn btn-cta" style="height:36px" id="saveConfigBtn" data-i18n="saveSettings">Save Settings</button>
            </div>
          </div>

          <div class="pref-group">
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="autoPasteLbl">Auto-Analyze on Global Paste</div>
                <div class="pref-hint" data-i18n="autoPasteHint">Pressing Ctrl+V anywhere in Nazzel immediately analyzes the copied link</div>
              </div>
              <div class="switch-row" data-toggle="autoPasteAnalyze" style="border:none;padding:0;background:transparent">
                <div class="sw"></div>
              </div>
            </div>
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="clipWatchLbl">Smart Clipboard Watcher</div>
                <div class="pref-hint" data-i18n="clipWatchHint">Detect copied YouTube, TikTok, X or Instagram links automatically with a 1-click Analyze pill</div>
              </div>
              <div class="switch-row" data-toggle="clipboardWatcher" style="border:none;padding:0;background:transparent">
                <div class="sw"></div>
              </div>
            </div>
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="desktopIntegrationLbl">Desktop Integration</div>
                <div class="pref-hint" data-i18n="desktopIntegrationHint">Create a Windows desktop icon or enable completion alerts</div>
              </div>
              <div class="pref-ctrl">
                <button class="btn btn-sm" id="createShortcutBtn" data-i18n="createShortcut">Desktop Icon</button>
                <button class="btn btn-sm" id="enableNotifBtn" data-i18n="enableNotif">Notifications</button>
              </div>
            </div>
          </div>

          <div class="support-card">
            <div class="support-card-left">
              <div class="support-heart" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
              <div>
                <div class="pref-label" data-i18n="supportTitle">Support Nazzel Development</div>
                <div class="pref-hint" data-i18n="supportHint">Nazzel is 100% free &amp; open source with zero ads. Your support keeps it fast and maintained.</div>
              </div>
            </div>
            <div class="pref-ctrl">
              <a class="btn btn-sm" href="https://github.com/Itsmhmod/nazzel" target="_blank" rel="noopener" style="text-decoration:none" data-i18n="starGithubBtn">Star on GitHub</a>
              <a class="btn btn-cta btn-sm" href="https://itsmhmod.github.io/nazzel/support.html" target="_blank" rel="noopener" style="text-decoration:none;height:32px" data-i18n="supportBtn">Support Project</a>
            </div>
          </div>
        </div>

        <!-- TAB 2: APPEARANCE & LANGUAGE -->
        <div class="settings-pane" id="st-appearance">
          <div class="panel" style="margin-bottom:14px">
            <div style="margin-bottom:14px">
              <div class="pref-label" data-i18n="themeSectionTitle">Color Theme</div>
              <div class="pref-hint" data-i18n="themeSectionSub">Choose a balanced monochrome or light surface palette</div>
            </div>
            <div class="theme-grid">
              <button class="theme-card" data-pick-theme="obsidian">
                <div class="theme-preview" style="background:#09090b">
                  <div class="tp-rail" style="background:#18181c"></div>
                  <div class="tp-body"><div class="tp-bar" style="background:#18181c"></div><div class="tp-line" style="background:#fafafa"></div></div>
                </div>
                <div><div style="font-size:13.5px;font-weight:700">Obsidian Dark</div><div style="font-size:11.5px;color:var(--muted)" data-i18n="themeObsSub">Pure zinc monochrome</div></div>
              </button>

              <button class="theme-card" data-pick-theme="midnight">
                <div class="theme-preview" style="background:#0b0f19">
                  <div class="tp-rail" style="background:#1a2336"></div>
                  <div class="tp-body"><div class="tp-bar" style="background:#1a2336"></div><div class="tp-line" style="background:#38bdf8"></div></div>
                </div>
                <div><div style="font-size:13.5px;font-weight:700">Midnight Slate</div><div style="font-size:11.5px;color:var(--muted)" data-i18n="themeMidSub">Deep navy slate</div></div>
              </button>

              <button class="theme-card" data-pick-theme="snow">
                <div class="theme-preview" style="background:#f6f7f9">
                  <div class="tp-rail" style="background:#e4e7ec"></div>
                  <div class="tp-body"><div class="tp-bar" style="background:#ffffff;border:1px solid #d4d4d8"></div><div class="tp-line" style="background:#09090b"></div></div>
                </div>
                <div><div style="font-size:13.5px;font-weight:700">Snow Light</div><div style="font-size:11.5px;color:var(--muted)" data-i18n="themeSnowSub">Crisp daylight paper</div></div>
              </button>
            </div>
          </div>

          <div class="pref-group">
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="langLbl">Interface Language</div>
                <div class="pref-hint" data-i18n="langHint">Switches layout direction automatically (LTR / RTL)</div>
              </div>
              <div class="seg">
                <button class="seg-item" data-pick-lang="en">English</button>
                <button class="seg-item" data-pick-lang="ar">العربية</button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: DOWNLOAD RULES (Unified Single Source of Truth) -->
        <div class="settings-pane" id="st-rules">
          <div class="rules-grid">
            <div class="switch-row" data-toggle="embedMetadata">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optMeta">Thumbnail &amp; Metadata</div><div style="font-size:11px;color:var(--muted)" data-i18n="optMetaSub">Embed cover art and tags</div></div>
              <div class="sw"></div>
            </div>
            <div class="switch-row" data-toggle="autoFolder">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optAutoFolder">Playlist Auto-Folder</div><div style="font-size:11px;color:var(--muted)" data-i18n="optAutoFolderSub">Numbered folder per playlist</div></div>
              <div class="sw"></div>
            </div>
            <div class="switch-row" data-toggle="embedSubtitles">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optEmbedSubs">Embed Subtitles</div><div style="font-size:11px;color:var(--muted)" data-i18n="optEmbedSubsSub">Mux captions into video</div></div>
              <div class="sw"></div>
            </div>
            <div class="switch-row" data-toggle="saveSubtitlesFile">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optSaveSrt">Save Separate .SRT</div><div style="font-size:11px;color:var(--muted)" data-i18n="optSaveSrtSub">Write .srt beside video</div></div>
              <div class="sw"></div>
            </div>
            <div class="switch-row" data-toggle="sponsorBlock">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optSponsor">SponsorBlock</div><div style="font-size:11px;color:var(--muted)" data-i18n="optSponsorSub">Skip sponsor segments</div></div>
              <div class="sw"></div>
            </div>
            <div class="switch-row" data-toggle="splitChapters">
              <div><div style="font-size:13px;font-weight:600" data-i18n="optChapters">Split by Chapters</div><div style="font-size:11px;color:var(--muted)" data-i18n="optChaptersSub">Save each YouTube chapter separately</div></div>
              <div class="sw"></div>
            </div>
          </div>

          <div class="pref-group">
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optContainer">Video Container</div></div>
              <select id="proContainer">
                <option value="mp4" data-i18n="cntMp4">MP4 (Universal)</option>
                <option value="mkv" data-i18n="cntMkv">MKV (Lossless)</option>
                <option value="webm">WebM</option>
              </select>
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optAudioFmt">Audio Format</div></div>
              <select id="proAudioFmt">
                <option value="mp3">MP3</option>
                <option value="m4a">M4A (AAC)</option>
                <option value="flac" data-i18n="audFlac">FLAC (Lossless)</option>
                <option value="opus">Opus</option>
                <option value="wav">WAV</option>
              </select>
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optSubLangs">Subtitle Languages</div></div>
              <select id="proSubLangs">
                <option value="en.*,ar.*" data-i18n="subEnAr">English &amp; Arabic</option>
                <option value="ar.*" data-i18n="subAr">Arabic Only</option>
                <option value="en.*" data-i18n="subEn">English Only</option>
                <option value="all" data-i18n="subAll">All Available</option>
              </select>
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optRateLimit">Speed Limit</div></div>
              <select id="proRateLimit">
                <option value="" data-i18n="speedUnlimited">Unlimited</option>
                <option value="1M">1 MB/s</option>
                <option value="2M">2 MB/s</option>
                <option value="5M">5 MB/s</option>
                <option value="10M">10 MB/s</option>
              </select>
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optCookies">Browser Cookies</div></div>
              <select id="proCookies">
                <option value="" data-i18n="cookiesNone">None (Default)</option>
                <option value="edge">Microsoft Edge</option>
                <option value="chrome">Google Chrome</option>
                <option value="firefox">Firefox</option>
              </select>
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optProxy">Proxy URL</div></div>
              <input id="proProxy" type="text" dir="ltr" placeholder="socks5://127.0.0.1:1080" style="width:260px" />
            </div>
            <div class="pref-row">
              <div><div class="pref-label" data-i18n="optClipTrim">Clip Trimmer (Start → End)</div></div>
              <div style="display:flex;gap:8px;align-items:center">
                <input id="proClipStart" type="text" dir="ltr" placeholder="00:00" style="width:92px" />
                <span class="rtl-flip" style="color:var(--dim)">→</span>
                <input id="proClipEnd" type="text" dir="ltr" placeholder="01:30" style="width:92px" />
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 4: ENGINE & AUTO-REPAIR (Interactive) -->
        <div class="settings-pane" id="st-engine">
          <div class="engine-banner" id="engineBanner">
            <div>
              <div style="font-size:15px;font-weight:700" id="healthText">Checking engine...</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px" data-i18n="engineAutoHint">Nazzel verifies SHA-256 checksums and auto-installs any missing or broken tool</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-sm" id="updateYtdlpBtn" data-i18n="updateYtdlpBtn">Update yt-dlp</button>
              <button class="btn btn-sm" id="refreshDoctorBtn" data-i18n="recheckBtn">Re-check</button>
              <button class="btn btn-cta btn-sm" style="height:32px" id="repairBtn" data-i18n="autoFixBtn">Auto-Fix All</button>
            </div>
          </div>

          <div class="pref-group" id="depsGrid"></div>

          <div class="pref-group">
            <div class="pref-row">
              <div>
                <div class="pref-label" data-i18n="maintenanceLbl">Maintenance &amp; Updates</div>
                <div class="pref-hint" data-i18n="maintenanceHint">Check for new Nazzel releases or clear cached link metadata</div>
              </div>
              <div class="pref-ctrl">
                <button class="btn btn-sm" id="clearCacheBtn" data-i18n="clearCacheBtn">Clear Cache</button>
                <button class="btn btn-sm" id="checkUpdateBtn" data-i18n="checkUpdates">Check Updates</button>
                <button class="btn btn-danger btn-sm" id="resetDefaultsBtn" data-i18n="resetDefaultsBtn">Reset Defaults</button>
              </div>
            </div>
          </div>

          <div class="repair-log" id="repairLog"></div>
        </div>
      </section>
    </main>
  </div>

  <script>${script}</script>
</body>
</html>`;
}
