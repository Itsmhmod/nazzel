export const DESKTOP_UI_STYLES = `
/* Nazzel — Precision Monochrome Desktop Design System (Linear / Raycast / Cobalt inspired) */

:root, [data-theme="obsidian"] {
  color-scheme: dark;
  --bg: #09090b;
  --rail-bg: #0c0c0f;
  --surface: #121215;
  --surface-2: #18181c;
  --surface-hover: #1f1f25;
  --input-bg: #0e0e11;
  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
  --specular: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --text: #fafafa;
  --text-2: #d4d4d8;
  --muted: #8a8a96;
  --dim: #52525b;
  --cta-bg: #fafafa;
  --cta-text: #09090b;
  --cta-hover: #e4e4e7;
  --accent: #38bdf8;
  --accent-soft: rgba(56, 189, 248, 0.12);
  --success: #22c55e;
  --success-soft: rgba(34, 197, 94, 0.13);
  --warning: #f59e0b;
  --warning-soft: rgba(245, 158, 11, 0.14);
  --danger: #ef4444;
  --danger-soft: rgba(239, 68, 68, 0.14);
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.35);
  --shadow-lg: 0 24px 64px rgba(0, 0, 0, 0.55);
  --dot-color: rgba(255, 255, 255, 0.045);
}

[data-theme="midnight"] {
  color-scheme: dark;
  --bg: #0b0f19;
  --rail-bg: #0e1320;
  --surface: #131a29;
  --surface-2: #1a2336;
  --surface-hover: #212c44;
  --input-bg: #0f1522;
  --border: rgba(148, 163, 184, 0.13);
  --border-strong: rgba(148, 163, 184, 0.24);
  --specular: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --text: #f8fafc;
  --text-2: #cbd5e1;
  --muted: #94a3b8;
  --dim: #64748b;
  --cta-bg: #f8fafc;
  --cta-text: #0b0f19;
  --cta-hover: #e2e8f0;
  --accent: #38bdf8;
  --accent-soft: rgba(56, 189, 248, 0.14);
  --dot-color: rgba(148, 163, 184, 0.055);
}

[data-theme="snow"] {
  color-scheme: light;
  --bg: #f6f7f9;
  --rail-bg: #ffffff;
  --surface: #ffffff;
  --surface-2: #f1f3f6;
  --surface-hover: #e9ecf1;
  --input-bg: #ffffff;
  --border: rgba(9, 9, 11, 0.09);
  --border-strong: rgba(9, 9, 11, 0.18);
  --specular: inset 0 1px 0 rgba(255, 255, 255, 0.9);
  --text: #09090b;
  --text-2: #27272a;
  --muted: #63636e;
  --dim: #a1a1aa;
  --cta-bg: #09090b;
  --cta-text: #ffffff;
  --cta-hover: #27272a;
  --accent: #0284c7;
  --accent-soft: rgba(2, 132, 199, 0.1);
  --success: #16a34a;
  --success-soft: rgba(22, 163, 74, 0.11);
  --warning: #d97706;
  --warning-soft: rgba(217, 119, 6, 0.11);
  --danger: #dc2626;
  --danger-soft: rgba(220, 38, 38, 0.11);
  --shadow-sm: 0 1px 3px rgba(9, 9, 11, 0.06);
  --shadow-lg: 0 20px 50px rgba(9, 9, 11, 0.12);
  --dot-color: rgba(9, 9, 11, 0.05);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
button, input, select, textarea { font-family: inherit; }

/* Native Electron Frameless Titlebar */
.titlebar {
  display: none;
  height: 36px;
  background: var(--rail-bg);
  border-bottom: 1px solid var(--border);
  align-items: center;
  justify-content: space-between;
  padding-inline-start: 14px;
  -webkit-app-region: drag;
  position: relative;
  z-index: 300;
}
body.is-desktop .titlebar { display: flex; }
body.is-desktop .shell { height: calc(100vh - 36px); }
body.is-desktop #view-download.active { min-height: calc(100vh - 112px); }

.tb-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-2);
  letter-spacing: -0.1px;
}
.tb-controls {
  display: flex;
  height: 100%;
  -webkit-app-region: no-drag;
}
.tb-btn {
  width: 44px;
  height: 100%;
  border: none;
  background: transparent;
  color: var(--muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.12s, color 0.12s;
}
.tb-btn:hover { background: var(--surface-2); color: var(--text); }
.tb-btn.close:hover { background: #dc2626; color: #ffffff; }

html, body {
  width: 100%;
  height: 100%;
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', 'Segoe UI Variable', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
  user-select: none;
  transition: background 0.25s ease, color 0.2s ease;
}

[dir="rtl"] body {
  font-family: 'Cairo', 'Segoe UI Variable', 'Tahoma', sans-serif;
}

/* Subtle Architectural Dot Canvas */
.canvas-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(var(--dot-color) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, #000 20%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, #000 20%, transparent 100%);
}

/* App Shell: 68px Precision Icon Rail + Fluid Workspace */
.shell {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 68px 1fr;
  height: 100vh;
}

/* Left Icon Rail (Cobalt / Arc / Raycast style) */
.rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0 14px;
  background: var(--rail-bg);
  border-inline-end: 1px solid var(--border);
  gap: 8px;
}

.rail-logo {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--cta-bg);
  color: var(--cta-text);
  display: grid;
  place-items: center;
  margin-bottom: 12px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.rail-logo:hover { transform: scale(1.06); }

.rail-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.rail-btn {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.rail-btn:hover {
  background: var(--surface-2);
  color: var(--text);
}
.rail-btn.active {
  background: var(--surface-2);
  border-color: var(--border-strong);
  color: var(--text);
  box-shadow: var(--specular);
}
.rail-btn .rail-tip {
  position: absolute;
  inset-inline-start: 54px;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.15s ease;
  box-shadow: var(--shadow-sm);
  z-index: 40;
}
[dir="rtl"] .rail-btn .rail-tip { transform: translateX(4px); }
.rail-btn:hover .rail-tip { opacity: 1; transform: translateX(0); }

.rail-badge {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--accent);
  color: #040914;
  font-size: 10px;
  font-weight: 800;
  display: grid;
  place-items: center;
  font-variant-numeric: tabular-nums;
}

.rail-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
  width: 42px;
}

.rail-lang {
  width: 38px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.16s ease;
}
.rail-lang:hover { border-color: var(--border-strong); color: var(--text); }

.health-dot-btn {
  position: relative;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.health-dot-btn:hover { background: var(--surface-2); }
.health-dot-btn .rail-tip {
  position: absolute;
  inset-inline-start: 48px;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.15s ease;
  box-shadow: var(--shadow-sm);
  z-index: 40;
}
[dir="rtl"] .health-dot-btn .rail-tip { transform: translateX(4px); }
.health-dot-btn:hover .rail-tip { opacity: 1; transform: translateX(0); }
.h-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--dim);
}
.h-dot.ok { background: var(--success); box-shadow: 0 0 0 3px var(--success-soft); }
.h-dot.warn { background: var(--warning); box-shadow: 0 0 0 3px var(--warning-soft); }

/* Workspace */
.workspace {
  overflow-y: auto;
  padding: 28px 40px 44px;
  scroll-behavior: smooth;
}
.workspace::-webkit-scrollbar { width: 6px; }
.workspace::-webkit-scrollbar-track { background: transparent; }
.workspace::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 999px; }

.view { display: none; max-width: 920px; margin: 0 auto; width: 100%; }
.view.active { display: block; animation: fadeIn 0.24s cubic-bezier(0.22, 1, 0.36, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Download View: Centered Editorial Focus */
#view-download.active {
  min-height: calc(100vh - 76px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
#view-download.active.has-preview { justify-content: flex-start; }

.hero-center {
  position: relative;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}
.hero-spotlight {
  position: absolute;
  top: -70px;
  left: 50%;
  transform: translateX(-50%);
  width: 520px;
  height: 240px;
  background: radial-gradient(ellipse at center, rgba(56, 189, 248, 0.11) 0%, rgba(255, 255, 255, 0.03) 42%, transparent 72%);
  pointer-events: none;
  z-index: 0;
}
[data-theme="snow"] .hero-spotlight {
  background: radial-gradient(ellipse at center, rgba(2, 132, 199, 0.09) 0%, transparent 70%);
}
.hero-center > * { position: relative; z-index: 1; }

.platforms-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 26px;
}
.plat-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--muted);
}
.home-footer-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 20px;
  font-size: 11.5px;
  color: var(--dim);
}
.home-footer-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.save-preview-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border-top: 1px solid var(--border);
  background: var(--rail-bg);
  font-size: 11.5px;
  color: var(--muted);
  font-family: ui-monospace, Consolas, monospace;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pl-idx-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--text-2);
  font-variant-numeric: tabular-nums;
  margin-inline-end: 6px;
}
.hero-head {
  text-align: center;
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}
.brand-mark-lg {
  width: 52px;
  height: 52px;
  border-radius: 15px;
  background: var(--cta-bg);
  color: var(--cta-text);
  display: grid;
  place-items: center;
  box-shadow: var(--specular), var(--shadow-lg);
  flex-shrink: 0;
}
.brand-wordmark {
  font-size: 52px;
  font-weight: 800;
  letter-spacing: -2.2px;
  line-height: 1;
  color: var(--text);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
.brand-meta-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 600;
}
.hero-kicker .k-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}
.hero-sub {
  font-size: 14.5px;
  color: var(--muted);
  max-width: 520px;
}

/* Raycast-grade Command Input Bar */
.cmd-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 58px;
  padding: 0 8px 0 18px;
  border-radius: 15px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  box-shadow: var(--specular), var(--shadow-sm);
  transition: border-color 0.2s, box-shadow 0.2s;
}
[dir="rtl"] .cmd-bar { padding: 0 18px 0 8px; }
.cmd-bar:focus-within {
  border-color: var(--text);
  box-shadow: 0 0 0 3px var(--border), var(--shadow-lg);
}
.cmd-bar-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-size: 15px;
  font-weight: 500;
  user-select: text;
}
.cmd-bar-input::placeholder { color: var(--dim); }

.platform-chip {
  display: none;
  align-items: center;
  padding: 4px 9px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
}
.platform-chip.show { display: inline-flex; }

/* Controls Strip Below Input */
.hero-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
  flex-wrap: wrap;
}

.seg {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  gap: 2px;
  flex-shrink: 0;
}
.seg-item {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.16s ease;
}
.seg-item:hover { color: var(--text); }
.seg-item.active {
  background: var(--surface-2);
  color: var(--text);
  box-shadow: var(--specular);
}

.toolbar-actions { display: flex; align-items: center; gap: 6px; }

/* Precision Tactile Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: var(--specular);
  transition: all 0.15s cubic-bezier(0.22, 1, 0.36, 1);
}
.btn:hover:not(:disabled) { background: var(--surface-2); border-color: var(--border-strong); color: var(--text); }
.btn:active:not(:disabled) { transform: scale(0.98); }
.btn:disabled { opacity: 0.45; cursor: not-allowed; }

.btn-cta {
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  background: var(--cta-bg);
  color: var(--cta-text);
  border-color: transparent;
  font-weight: 700;
  box-shadow: var(--shadow-sm);
}
.btn-cta:hover:not(:disabled) { background: var(--cta-hover); color: var(--cta-text); }
.btn-cta.btn-sm { height: 32px; padding: 0 13px; font-size: 12.5px; border-radius: 8px; }

.btn-sm { height: 32px; padding: 0 11px; font-size: 12px; border-radius: 8px; }
.btn-active {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}
.btn-active:hover:not(:disabled) { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
.btn-icon { width: 32px; height: 32px; padding: 0; border-radius: 8px; }
.btn-ghost { background: transparent; border-color: transparent; box-shadow: none; color: var(--muted); }
.btn-ghost:hover:not(:disabled) { background: var(--surface-2); color: var(--text); border-color: transparent; }
.btn-danger { background: var(--danger-soft); border-color: transparent; color: var(--danger); box-shadow: none; }
.btn-danger:hover:not(:disabled) { background: rgba(239, 68, 68, 0.22); color: var(--danger); }

.opt-dot {
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--cta-bg);
  color: var(--cta-text);
  font-size: 10px;
  font-weight: 800;
  display: inline-grid;
  place-items: center;
}

/* Surfaces & Cards */
.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
  box-shadow: var(--specular), var(--shadow-sm);
}
.panel + .panel { margin-top: 14px; }

.page-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 20px;
}
.page-title { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
.page-sub { font-size: 13px; color: var(--muted); margin-top: 2px; }

/* Batch Textarea */
.batch-area {
  width: 100%;
  min-height: 110px;
  resize: vertical;
  background: var(--input-bg);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  padding: 12px 14px;
  color: var(--text);
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.6;
  outline: none;
  user-select: text;
}
.batch-area:focus { border-color: var(--text); }

/* Recent Downloads Shelf (Home) */
.recent-wrap {
  width: 100%;
  max-width: 700px;
  margin: 30px auto 0;
}
.recent-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--dim);
}
.recent-row-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  overflow: hidden;
}
.recent-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  transition: background 0.15s;
}
.recent-item + .recent-item { border-top: 1px solid var(--border); }
.recent-item:hover { background: var(--surface-2); }
.recent-name { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.recent-meta { font-size: 11.5px; color: var(--muted); font-variant-numeric: tabular-nums; }

/* Analyzed Video / Playlist Card + Ambient Glow */
.media-stage {
  position: relative;
  width: 100%;
  max-width: 820px;
  margin: 22px auto 0;
}
.ambient-glow {
  position: absolute;
  inset: -14px -18px;
  z-index: 0;
  border-radius: 26px;
  background-size: cover;
  background-position: center;
  filter: blur(52px) saturate(1.35);
  opacity: 0.16;
  pointer-events: none;
  transition: opacity 0.4s ease;
}
[data-theme="snow"] .ambient-glow { opacity: 0.1; }

.media-card {
  position: relative;
  z-index: 1;
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--specular), var(--shadow-lg);
  animation: fadeIn 0.25s ease;
}

/* Inline Per-Download Control Strip inside Media Card */
.card-ctrl-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 18px;
  border-top: 1px solid var(--border);
  background: var(--input-bg);
}
.card-ctrl-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.pill-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.pill-toggle:hover { border-color: var(--border-strong); color: var(--text); }
.pill-toggle.on {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}

/* Skeleton Shimmer */
.skel {
  border-radius: 8px;
  background: linear-gradient(90deg, var(--surface-2) 25%, var(--surface-hover) 50%, var(--surface-2) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.3s ease-in-out infinite;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Floating Active Downloads Mini-Bar */
.mini-bar {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  z-index: 120;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px 8px 14px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  box-shadow: var(--specular), var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  max-width: 92vw;
}
.mini-bar.show {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}
.mini-track {
  width: 96px;
  height: 5px;
  border-radius: 999px;
  background: var(--input-bg);
  overflow: hidden;
}
.mini-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  transition: width 0.22s ease;
}
.queue-bulk {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
[dir="rtl"] .rtl-flip {
  display: inline-block;
  transform: scaleX(-1);
}
.media-head {
  display: grid;
  grid-template-columns: 248px 1fr;
  gap: 20px;
  padding: 18px;
  align-items: center;
}
.thumb-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface-2);
  border: 1px solid var(--border);
}
.thumb-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
.thumb-time {
  position: absolute;
  bottom: 6px;
  right: 6px;
  background: rgba(9, 9, 11, 0.85);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  font-variant-numeric: tabular-nums;
}
.m-title { font-size: 17px; font-weight: 700; line-height: 1.35; margin: 6px 0; user-select: text; }
.m-meta { display: flex; flex-wrap: wrap; gap: 12px; font-size: 12.5px; color: var(--muted); margin-bottom: 12px; }

.preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 8px;
  padding: 0 18px 16px;
}
.preset-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 11px 12px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--input-bg);
  color: var(--text);
  text-align: start;
  cursor: pointer;
  transition: all 0.16s ease;
}
.preset-box:hover, .preset-box.active {
  border-color: var(--text);
  background: var(--surface-2);
  transform: translateY(-1px);
}
.preset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
}
.preset-size {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-2);
  font-variant-numeric: tabular-nums;
}
.preset-title { font-size: 13px; font-weight: 700; margin-top: 4px; }
.preset-sub { font-size: 11px; color: var(--muted); }

/* Playlist Quality Pills Strip */
.pl-quality-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  padding: 10px 18px;
  border-top: 1px solid var(--border);
  background: var(--surface);
}
.q-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--input-bg);
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.q-pill:hover { border-color: var(--border-strong); color: var(--text); }
.q-pill.active {
  background: var(--cta-bg);
  color: var(--cta-text);
  border-color: transparent;
}
.pl-range-box {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 4px;
  border-radius: 9px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.pl-range-box input {
  width: 58px;
  height: 26px;
  padding: 0 4px;
  text-align: center;
  font-size: 12px;
  border: none !important;
  background: transparent !important;
}

.stream-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 6px;
  padding: 12px 18px 18px;
  border-top: 1px solid var(--border);
  max-height: 260px;
  overflow-y: auto;
}
.stream-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 11px;
  border-radius: 9px;
  background: var(--input-bg);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: border-color 0.15s;
}
.stream-row:hover { border-color: var(--text); }

/* Playlist Rows */
.pl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 18px;
  border-top: 1px solid var(--border);
  background: var(--input-bg);
}
.pl-list {
  max-height: 320px;
  overflow-y: auto;
  border-top: 1px solid var(--border);
}
.pl-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 18px;
  cursor: pointer;
  transition: background 0.14s;
}
.pl-item + .pl-item { border-top: 1px solid var(--border); }
.pl-item:hover { background: var(--surface-2); }
.pl-item.selected { background: var(--accent-soft); }
.pl-box {
  width: 17px;
  height: 17px;
  border-radius: 5px;
  border: 1.5px solid var(--muted);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.pl-item.selected .pl-box { background: var(--cta-bg); border-color: var(--cta-bg); color: var(--cta-text); }
.pl-thumb { width: 56px; height: 32px; border-radius: 6px; object-fit: cover; background: var(--surface-2); flex-shrink: 0; }

/* Tags */
.tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.t-neutral { background: var(--surface-2); color: var(--text-2); border: 1px solid var(--border); }
.t-accent { background: var(--accent-soft); color: var(--accent); }
.t-ok { background: var(--success-soft); color: var(--success); }
.t-warn { background: var(--warning-soft); color: var(--warning); }
.t-err { background: var(--danger-soft); color: var(--danger); }

/* Linear-Style Queue & History Lists */
.list-frame {
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
  overflow: hidden;
}
.q-row {
  padding: 15px 18px;
  transition: background 0.15s;
}
.q-row + .q-row { border-top: 1px solid var(--border); }
.q-top { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.q-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.q-thumb { width: 58px; height: 34px; border-radius: 7px; object-fit: cover; background: var(--surface-2); flex-shrink: 0; }
.q-title { font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.q-sub { font-size: 11.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
.q-mid { display: grid; grid-template-columns: 1fr 116px; gap: 16px; align-items: center; margin-top: 11px; }
.p-track { height: 5px; width: 100%; border-radius: 999px; background: var(--surface-2); overflow: hidden; margin-bottom: 7px; }
.p-fill { height: 100%; border-radius: 999px; background: var(--text); transition: width 0.22s ease; }
.p-fill.ok { background: var(--success); }
.p-fill.err { background: var(--danger); }
.q-stats { display: flex; gap: 14px; flex-wrap: wrap; font-size: 11.5px; color: var(--muted); font-variant-numeric: tabular-nums; }
.q-stats strong { color: var(--text); }

/* Stats Strip (History) */
.metrics-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
  overflow: hidden;
  margin-bottom: 16px;
}
.metric-cell { padding: 13px 16px; }
.metric-cell + .metric-cell { border-inline-start: 1px solid var(--border); }
.metric-k { font-size: 11.5px; color: var(--muted); font-weight: 600; }
.metric-v { font-size: 20px; font-weight: 800; margin-top: 3px; font-variant-numeric: tabular-nums; letter-spacing: -0.4px; }

/* Tools Studio — 3x2 Bento Launcher + Stage */
.tools-deck {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}
.transcript-box {
  width: 100%;
  min-height: 210px;
  max-height: 360px;
  resize: vertical;
  background: var(--input-bg);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  padding: 14px;
  color: var(--text);
  font-size: 13.5px;
  line-height: 1.7;
  outline: none;
  user-select: text;
}
.merge-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--input-bg);
  overflow: hidden;
  margin-top: 14px;
}
.merge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
}
.merge-row + .merge-row { border-top: 1px solid var(--border); }
.target-size-bar {
  display: none;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--input-bg);
  border: 1px solid var(--border);
}
.target-size-bar.show { display: flex; }
.tool-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 15px;
  border-radius: 13px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  text-align: start;
  cursor: pointer;
  box-shadow: var(--specular);
  transition: all 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.tool-card:hover {
  background: var(--surface-2);
  border-color: var(--border-strong);
  transform: translateY(-1px);
}
.tool-card.active {
  background: var(--surface-2);
  border-color: var(--text);
  box-shadow: var(--specular), var(--shadow-sm);
}
.tool-card-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tool-icon-box {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  background: var(--input-bg);
  color: var(--text-2);
  transition: all 0.18s ease;
}
.tool-card.active .tool-icon-box {
  background: var(--cta-bg);
  color: var(--cta-text);
  border-color: transparent;
}
.tool-active-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.18s ease;
}
.tool-card.active .tool-active-dot {
  opacity: 1;
  transform: scale(1);
}
.tool-card-title {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: -0.2px;
}
.tool-card-sub {
  font-size: 11.5px;
  color: var(--muted);
  line-height: 1.4;
}

.tool-pane { display: none; animation: fadeIn 0.22s cubic-bezier(0.22, 1, 0.36, 1); }
.tool-pane.active { display: block; }

.tool-stage {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--specular), var(--shadow-sm);
}
.stage-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}
.stage-head-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.stage-title { font-size: 15.5px; font-weight: 700; letter-spacing: -0.2px; }
.stage-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }

.tool-hints {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.tool-hint-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--input-bg);
  border: 1px solid var(--border);
  font-size: 11.5px;
  color: var(--muted);
  font-weight: 500;
}

/* Tactile File Dropzone (Converter & Inspector) */
.file-dropzone {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1.5px dashed var(--border-strong);
  background: var(--input-bg);
  cursor: pointer;
  transition: all 0.18s ease;
}
.file-dropzone:hover {
  border-color: var(--text);
  background: var(--surface-2);
}
.file-dropzone.has-file {
  border-style: solid;
  border-color: var(--border-strong);
}
.dropzone-main {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}
.dropzone-ico {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-2);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.dropzone-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dropzone-path {
  font-size: 11.5px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 2px;
}

/* Converter Operations Grid */
.op-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 16px;
}
.op-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 13px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--input-bg);
  color: var(--text);
  text-align: start;
  cursor: pointer;
  transition: all 0.16s ease;
}
.op-card:hover {
  border-color: var(--border-strong);
  background: var(--surface-2);
}
.op-card.active {
  border-color: var(--text);
  background: var(--surface-2);
  box-shadow: var(--specular);
}
.op-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  color: var(--muted);
}
.op-card.active .op-card-top { color: var(--text); }
.op-card-name { font-size: 13px; font-weight: 700; }
.op-card-sub { font-size: 11px; color: var(--muted); }

.speed-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 12px; }
.speed-cell { padding: 12px 10px; border-radius: 11px; background: var(--input-bg); border: 1px solid var(--border); text-align: center; }
.speed-cell.hi { border-color: var(--text); background: var(--surface-2); }
.speed-x { font-size: 11.5px; font-weight: 700; color: var(--muted); }
.speed-t { font-size: 14px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }

.probe-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
.probe-cell { padding: 11px 13px; border-radius: 10px; background: var(--input-bg); border: 1px solid var(--border); }
.probe-k { font-size: 11px; color: var(--muted); font-weight: 600; }
.probe-v { font-size: 13.5px; font-weight: 700; margin-top: 3px; font-variant-numeric: tabular-nums; }

/* macOS / Linear Grouped Settings */
.pref-group {
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
  overflow: hidden;
  margin-bottom: 14px;
}
.pref-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 18px;
}
.pref-row + .pref-row { border-top: 1px solid var(--border); }
.pref-label { font-size: 13.5px; font-weight: 600; }
.pref-hint { font-size: 11.5px; color: var(--muted); margin-top: 2px; }
.pref-ctrl { display: flex; align-items: center; gap: 8px; }

.deps-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; padding: 14px 18px; }
.dep-cell { padding: 10px 12px; border-radius: 10px; background: var(--input-bg); border: 1px solid var(--border); }

/* Settings Control Center (Tabs, Theme Swatches, Interactive Engine Rows) */
.settings-pane { display: none; animation: fadeIn 0.2s ease; }
.settings-pane.active { display: block; }

.theme-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.theme-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 13px;
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text);
  text-align: start;
  cursor: pointer;
  transition: all 0.18s ease;
}
.theme-card:hover { border-color: var(--border-strong); transform: translateY(-1px); }
.theme-card.active { border-color: var(--text); background: var(--surface-2); box-shadow: var(--shadow-sm); }
.theme-preview {
  height: 78px;
  border-radius: 9px;
  border: 1px solid rgba(128, 128, 128, 0.22);
  padding: 10px;
  display: flex;
  gap: 8px;
  overflow: hidden;
}
.tp-rail { width: 14px; border-radius: 4px; opacity: 0.9; }
.tp-body { flex: 1; display: flex; flex-direction: column; gap: 6px; justify-content: center; }
.tp-bar { height: 12px; border-radius: 4px; width: 100%; }
.tp-line { height: 7px; border-radius: 4px; width: 65%; opacity: 0.45; }

.engine-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 13px;
  border: 1px solid var(--border);
  background: var(--surface);
  margin-bottom: 14px;
}
.engine-banner.ok { border-color: rgba(34, 197, 94, 0.35); background: linear-gradient(135deg, var(--surface) 0%, var(--success-soft) 100%); }
.engine-banner.warn { border-color: rgba(245, 158, 11, 0.4); background: linear-gradient(135deg, var(--surface) 0%, var(--warning-soft) 100%); }

.dep-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 18px;
}
.dep-list-row + .dep-list-row { border-top: 1px solid var(--border); }
.dep-info { min-width: 0; flex: 1; }
.dep-name-line { display: flex; align-items: center; gap: 8px; }
.dep-path { font-size: 11px; color: var(--muted); font-family: ui-monospace, Consolas, monospace; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.repair-log {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--input-bg);
  border: 1px solid var(--border);
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11.5px;
  color: var(--text-2);
  line-height: 1.6;
  max-height: 150px;
  overflow-y: auto;
  white-space: pre-wrap;
  display: none;
}
.repair-log.show { display: block; }

.rules-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}

.rules-summary-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--specular);
  transition: all 0.15s ease;
}
.rules-summary-btn:hover { border-color: var(--border-strong); color: var(--text); background: var(--surface-2); }
.rules-summary-btn .rs-lbl { color: var(--muted); font-weight: 500; }

.pl-bar-lbl {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--muted);
  margin-inline-end: 4px;
  white-space: nowrap;
}

input[type="text"]:not(.cmd-bar-input):not(.cmd-search), input[type="number"], select {
  background: var(--input-bg);
  border: 1px solid var(--border-strong);
  border-radius: 9px;
  padding: 8px 11px;
  color: var(--text);
  font-size: 13px;
  outline: none;
  user-select: text;
}
input[type="text"]:not(.cmd-bar-input):not(.cmd-search):focus, input[type="number"]:focus, select:focus { border-color: var(--text); }

.drawer, .pl-list, .stream-grid, .cmd-items, .workspace {
  scrollbar-width: thin;
  scrollbar-color: var(--border-strong) transparent;
}
.drawer::-webkit-scrollbar, .pl-list::-webkit-scrollbar, .stream-grid::-webkit-scrollbar, .cmd-items::-webkit-scrollbar {
  width: 6px;
}
.drawer::-webkit-scrollbar-track, .pl-list::-webkit-scrollbar-track, .stream-grid::-webkit-scrollbar-track, .cmd-items::-webkit-scrollbar-track {
  background: transparent;
}
.drawer::-webkit-scrollbar-thumb, .pl-list::-webkit-scrollbar-thumb, .stream-grid::-webkit-scrollbar-thumb, .cmd-items::-webkit-scrollbar-thumb {
  background: var(--border-strong);
  border-radius: 999px;
}

/* Slide-Over Options Drawer */
.drawer-bg {
  position: fixed;
  inset: 0;
  z-index: 150;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  display: none;
  justify-content: flex-end;
}
.drawer-bg.open { display: flex; }
.drawer {
  width: 370px;
  max-width: 92vw;
  height: 100vh;
  background: var(--rail-bg);
  border-inline-start: 1px solid var(--border-strong);
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  animation: fadeIn 0.2s ease;
}
.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  cursor: pointer;
}
.sw {
  position: relative;
  width: 34px;
  height: 19px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  flex-shrink: 0;
  transition: background 0.18s;
}
.sw::after {
  content: '';
  position: absolute;
  top: 2px;
  inset-inline-start: 2px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--muted);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.18s;
}
.switch-row.on .sw { background: var(--cta-bg); border-color: var(--cta-bg); }
.switch-row.on .sw::after { transform: translateX(15px); background: var(--cta-text); }
[dir="rtl"] .switch-row.on .sw::after { transform: translateX(-15px); }

/* Command Palette */
.cmd-bg {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: none;
  align-items: flex-start;
  justify-content: center;
  padding-top: 14vh;
}
.cmd-bg.open { display: flex; }
.cmd-box {
  width: 520px;
  max-width: 92vw;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.cmd-search {
  width: 100%;
  padding: 14px 16px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  color: var(--text);
  font-size: 14.5px;
  outline: none;
}
.cmd-items { padding: 6px; max-height: 300px; overflow-y: auto; }
.cmd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}
.cmd-row:hover { background: var(--surface-2); }
.kbd {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10.5px;
  padding: 2px 6px;
  border-radius: 5px;
  border: 1px solid var(--border);
  color: var(--muted);
}

/* Drop Veil, Empty, Toasts, Spinner */
.drop-veil {
  position: fixed;
  inset: 14px;
  z-index: 190;
  border-radius: 18px;
  border: 2px dashed var(--text);
  background: var(--bg);
  opacity: 0.94;
  display: none;
  place-items: center;
  color: var(--text);
  font-size: 18px;
  font-weight: 700;
}
.drop-veil.show { display: grid; }

.toasts { position: fixed; bottom: 20px; inset-inline-end: 22px; z-index: 250; display: flex; flex-direction: column; gap: 6px; }
.toast {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-size: 12.5px;
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  animation: fadeIn 0.2s ease;
}
.toast.err { border-color: var(--danger); color: var(--danger); }

.empty {
  text-align: center;
  padding: 56px 20px;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.spin {
  width: 14px;
  height: 14px;
  border: 2px solid var(--border-strong);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: sp 0.65s linear infinite;
}
@keyframes sp { to { transform: rotate(360deg); } }

@media (max-width: 820px) {
  .workspace { padding: 20px 18px; }
  .media-head { grid-template-columns: 1fr; }
  .preset-grid, .deps-row, .speed-row, .probe-grid, .metrics-bar, .tools-deck, .op-grid { grid-template-columns: repeat(2, 1fr); }
  .q-mid { grid-template-columns: 1fr; }
}
`;
