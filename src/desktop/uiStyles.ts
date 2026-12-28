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
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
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
  transition: background 0.35s ease, border-color 0.3s ease;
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
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.rail-indicator {
  position: absolute;
  top: 0;
  left: 50%;
  width: 42px;
  height: 42px;
  margin-left: -21px;
  border-radius: 11px;
  background: var(--surface-2);
  border: 1px solid var(--border-strong);
  box-shadow: var(--specular), 0 4px 14px rgba(0, 0, 0, 0.22);
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transform: translate3d(0, 0, 0);
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease,
    background 0.22s ease,
    border-color 0.22s ease;
}
.rail-indicator.ready { opacity: 1; }
.rail-indicator::before {
  content: '';
  position: absolute;
  top: 11px;
  bottom: 11px;
  inset-inline-start: -13px;
  width: 3px;
  border-radius: 999px;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.rail-btn {
  position: relative;
  z-index: 1;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition:
    color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.rail-btn svg {
  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.rail-btn:hover {
  background: rgba(255, 255, 255, 0.045);
  color: var(--text);
}
[data-theme="snow"] .rail-btn:hover {
  background: rgba(9, 9, 11, 0.05);
}
.rail-btn:hover svg { transform: scale(1.08); }
.rail-btn:active { transform: scale(0.93); }
.rail-btn.active {
  background: transparent;
  border-color: transparent;
  color: var(--text);
  box-shadow: none;
}
.rail-btn.active svg { transform: scale(1.06); }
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
  padding: 20px 40px 44px;
  scroll-behavior: smooth;
}
.workspace::-webkit-scrollbar { width: 6px; }
.workspace::-webkit-scrollbar-track { background: transparent; }
.workspace::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 999px; }

.view { display: none; max-width: 920px; margin: 0 auto; width: 100%; }
.view.active { display: block; animation: viewEnter 0.44s var(--ease-out-expo); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes viewEnter {
  from { opacity: 0; transform: translateY(14px) scale(0.988); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes paneEnter {
  from { opacity: 0; transform: translateY(12px) scale(0.992); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes cardReveal {
  from { opacity: 0; transform: translateY(16px) scale(0.984); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes expandReveal {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes chipReveal {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes toastSlide {
  from { opacity: 0; transform: translateY(14px) scale(0.94); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes spotlightPulse {
  0%, 100% { opacity: 0.85; transform: translateX(-50%) scale(1); }
  50% { opacity: 1; transform: translateX(-50%) scale(1.05); }
}

/* Download View: Optically Centered Across Compact & Maximized Windows */
#view-download.active {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - 104px);
  padding-top: clamp(12px, 2.5vh, 28px);
  padding-bottom: clamp(44px, 10vh, 104px);
  transition:
    padding-top 0.44s var(--ease-out-expo),
    padding-bottom 0.44s var(--ease-out-expo);
}
body.is-desktop #view-download.active {
  min-height: calc(100vh - 140px);
}
#view-download.active.has-preview {
  min-height: 0;
  justify-content: flex-start;
  padding-top: 4px;
  padding-bottom: 24px;
}

.hero-center {
  position: relative;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}
.hero-spotlight {
  position: absolute;
  top: -36px;
  left: 50%;
  transform: translateX(-50%);
  width: 540px;
  height: 220px;
  background: radial-gradient(ellipse at center, rgba(56, 189, 248, 0.12) 0%, rgba(255, 255, 255, 0.03) 42%, transparent 72%);
  pointer-events: none;
  z-index: 0;
  animation: spotlightPulse 7s ease-in-out infinite;
}
[data-theme="snow"] .hero-spotlight {
  background: radial-gradient(ellipse at center, rgba(2, 132, 199, 0.09) 0%, transparent 70%);
}
.hero-center > :not(.hero-spotlight) { position: relative; z-index: 1; }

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
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.2s ease,
    color 0.2s ease,
    background 0.2s ease;
}
.plat-pill:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  color: var(--text-2);
  background: var(--surface-2);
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
  margin-bottom: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 14px;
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
  transition: transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.28s ease;
}
.brand-lockup:hover .brand-mark-lg {
  transform: translateY(-2px) scale(1.05) rotate(-3deg);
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
.platform-chip.show { display: inline-flex; animation: chipReveal 0.28s var(--ease-out-expo); }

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
  position: relative;
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  gap: 2px;
  flex-shrink: 0;
}
.seg-slider {
  position: absolute;
  top: 3px;
  left: 0;
  height: calc(100% - 6px);
  border-radius: 7px;
  background: var(--surface-2);
  box-shadow: var(--specular), 0 2px 8px rgba(0, 0, 0, 0.16);
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.18s ease;
}
.seg-slider.ready { opacity: 1; }
.seg-item {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s cubic-bezier(0.22, 1, 0.36, 1), transform 0.15s ease;
}
.seg-item:hover { color: var(--text); }
.seg-item:active { transform: scale(0.96); }
.seg-item.active {
  background: var(--surface-2);
  color: var(--text);
  box-shadow: var(--specular);
}
.seg.has-slider .seg-item.active {
  background: transparent;
  box-shadow: none;
}
.mode-animate {
  animation: paneEnter 0.4s var(--ease-out-expo);
}

.toolbar-actions { display: flex; align-items: center; gap: 6px; }

/* Precision Tactile Buttons */
.btn {
  position: relative;
  overflow: hidden;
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
  transition:
    background 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.btn:hover:not(:disabled) {
  background: var(--surface-2);
  border-color: var(--border-strong);
  color: var(--text);
  transform: translateY(-1px);
}
.btn:active:not(:disabled) { transform: scale(0.965); }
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
.btn-cta::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.24) 50%, transparent 75%);
  transform: translateX(-120%);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.btn-cta:hover:not(:disabled)::after { transform: translateX(120%); }
.btn-cta:hover:not(:disabled) {
  background: var(--cta-hover);
  color: var(--cta-text);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.26);
}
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
  transition: background 0.32s ease, border-color 0.28s ease;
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

/* History Row Items */
.recent-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  transition: background 0.22s var(--ease-out-expo), transform 0.22s var(--ease-out-expo);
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
  animation: cardReveal 0.48s var(--ease-out-expo);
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
  transition: opacity 0.65s ease;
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
  transition: background 0.32s ease, border-color 0.28s ease;
}
.streams-reveal {
  animation: expandReveal 0.38s var(--ease-out-expo);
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
  transition:
    background 0.22s var(--ease-out-expo),
    border-color 0.22s var(--ease-out-expo),
    color 0.22s var(--ease-out-expo),
    transform 0.2s var(--ease-out-expo);
}
.pill-toggle:hover { border-color: var(--border-strong); color: var(--text); transform: translateY(-1px); }
.pill-toggle:active { transform: scale(0.96); }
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
  transform: translateX(-50%) translateY(20px) scale(0.96);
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
  transition:
    opacity 0.34s var(--ease-out-expo),
    transform 0.42s var(--ease-out-expo);
  max-width: 92vw;
}
.mini-bar.show {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0) scale(1);
}
.clip-bar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(20px) scale(0.96);
  z-index: 125;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px 8px 14px;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid rgba(56, 189, 248, 0.35);
  box-shadow: var(--specular), var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  max-width: 92vw;
  transition: opacity 0.32s var(--ease-out-expo), transform 0.4s var(--ease-out-expo);
}
.clip-bar.show {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0) scale(1);
}
.update-banner {
  display: none;
  max-width: 920px;
  margin: 0 auto 14px;
  padding: 9px 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--surface) 0%, var(--accent-soft) 100%);
  border: 1px solid rgba(56, 189, 248, 0.32);
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  animation: paneEnter 0.38s var(--ease-out-expo);
}
.update-banner.show { display: flex; }
.sched-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 5px 0 8px;
  border-radius: 9px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.sched-input {
  background: transparent;
  border: none;
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
  outline: none;
  color-scheme: dark;
}
[data-theme="snow"] .sched-input { color-scheme: light; }
.trim-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
  background: var(--rail-bg);
  animation: expandReveal 0.34s var(--ease-out-expo);
}
.trim-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.trim-presets {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.trim-slider-wrap {
  position: relative;
  height: 30px;
  display: flex;
  align-items: center;
  direction: ltr;
}
.trim-track {
  position: relative;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}
.trim-fill {
  position: absolute;
  top: -1px;
  bottom: -1px;
  border-radius: 999px;
  background: var(--accent);
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
  pointer-events: none;
}
.trim-range {
  position: absolute;
  left: 0;
  width: 100%;
  margin: 0;
  background: transparent;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
  height: 30px;
}
.trim-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  pointer-events: auto;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--cta-bg);
  border: 2.5px solid var(--accent);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
  cursor: grab;
  transition: transform 0.16s ease;
}
.trim-range::-webkit-slider-thumb:hover { transform: scale(1.18); }
.trim-range::-webkit-slider-thumb:active { cursor: grabbing; transform: scale(1.08); }
.trim-bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.ai-prompt-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 12px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--input-bg);
  border: 1px solid var(--border);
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
  animation: paneEnter 0.42s var(--ease-out-expo) backwards;
  transition:
    transform 0.24s var(--ease-out-expo),
    border-color 0.22s ease,
    background 0.22s ease,
    box-shadow 0.24s ease;
}
.preset-box:nth-child(2) { animation-delay: 0.03s; }
.preset-box:nth-child(3) { animation-delay: 0.06s; }
.preset-box:nth-child(4) { animation-delay: 0.09s; }
.preset-box:nth-child(5) { animation-delay: 0.12s; }
.preset-box:nth-child(6) { animation-delay: 0.15s; }
.preset-box:nth-child(7) { animation-delay: 0.18s; }
.preset-box:nth-child(8) { animation-delay: 0.21s; }
.preset-box:hover, .preset-box.active {
  border-color: var(--text);
  background: var(--surface-2);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.preset-box:active { transform: translateY(0) scale(0.975); }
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
.p-fill.indeterminate {
  position: relative;
  animation: nazzelSlideIndet 1.35s var(--ease-in-out) infinite;
}
@keyframes nazzelSlideIndet {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(280%); }
}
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
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  margin-top: 0;
  pointer-events: none;
  transition:
    grid-template-rows 0.38s var(--ease-out-expo),
    opacity 0.28s ease,
    margin-top 0.34s var(--ease-out-expo);
}
.target-size-bar.show {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 12px;
  pointer-events: auto;
}
.target-size-inner {
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 0 12px;
  border-radius: 10px;
  background: var(--input-bg);
  border: 1px solid transparent;
  transition: padding 0.34s var(--ease-out-expo), border-color 0.28s ease;
}
.target-size-bar.show .target-size-inner {
  padding: 10px 12px;
  border-color: var(--border);
}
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
  transform: translateY(-2px);
  box-shadow: var(--specular), var(--shadow-sm);
}
.tool-card:active { transform: translateY(0) scale(0.985); }
.tool-card:hover .tool-icon-box { transform: scale(1.07); }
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

.tool-pane { display: none; animation: paneEnter 0.42s var(--ease-out-expo); }
.tool-pane.active { display: block; }
#calcResultArea > *,
#trResultArea > *,
#toolResultArea > *,
#mergeResultArea > *,
#thumbResultArea > *,
#probeResultArea > * {
  animation: cardReveal 0.44s var(--ease-out-expo);
}

.tool-stage {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--specular), var(--shadow-sm);
  transition: background 0.32s ease, border-color 0.28s ease;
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
  transition:
    transform 0.24s var(--ease-out-expo),
    border-color 0.22s ease,
    background 0.22s ease,
    box-shadow 0.24s ease;
}
.op-card:hover {
  border-color: var(--border-strong);
  background: var(--surface-2);
  transform: translateY(-2px);
}
.op-card:active { transform: scale(0.975); }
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
  transition: background 0.32s ease, border-color 0.28s ease;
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
.settings-pane { display: none; animation: paneEnter 0.42s var(--ease-out-expo); }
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
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.22s ease;
}
.theme-card:hover { border-color: var(--border-strong); transform: translateY(-2px); box-shadow: var(--shadow-sm); }
.theme-card:active { transform: scale(0.985); }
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

.support-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 18px;
  border-radius: 13px;
  border: 1px solid rgba(56, 189, 248, 0.22);
  background: linear-gradient(135deg, var(--surface) 0%, var(--accent-soft) 100%);
  margin-bottom: 14px;
  transition: border-color 0.25s ease, transform 0.25s var(--ease-out-expo);
}
.support-card:hover { border-color: rgba(56, 189, 248, 0.42); }
.support-card-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}
.support-heart {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(244, 63, 94, 0.14);
  border: 1px solid rgba(244, 63, 94, 0.28);
  color: #fb7185;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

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
.repair-log.show { display: block; animation: paneEnter 0.36s var(--ease-out-expo); }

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
  transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.18s;
}
.switch-row {
  transition: border-color 0.18s ease, background 0.18s ease, transform 0.16s ease;
}
.switch-row:hover { border-color: var(--border-strong); background: var(--surface-2); }
.switch-row:active { transform: scale(0.988); }
.switch-row.on .sw { background: var(--cta-bg); border-color: var(--cta-bg); }
.switch-row.on .sw::after { transform: translateX(15px); background: var(--cta-text); }
[dir="rtl"] .switch-row.on .sw::after { transform: translateX(-15px); }

/* Command Palette — Always-Mounted Smooth Open & Close */
.cmd-bg {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.58);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 14vh;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity 0.32s var(--ease-out-expo),
    visibility 0.32s var(--ease-out-expo);
}
.cmd-bg.open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.cmd-box {
  width: 520px;
  max-width: 92vw;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  opacity: 0;
  transform: translateY(-16px) scale(0.955);
  transition:
    transform 0.38s var(--ease-out-expo),
    opacity 0.28s ease;
}
.cmd-bg.open .cmd-box {
  opacity: 1;
  transform: translateY(0) scale(1);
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
  transition:
    background 0.2s var(--ease-out-expo),
    transform 0.22s var(--ease-out-expo);
}
.cmd-row:hover { background: var(--surface-2); transform: translateX(3px); }
[dir="rtl"] .cmd-row:hover { transform: translateX(-3px); }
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
  display: grid;
  place-items: center;
  color: var(--text);
  font-size: 18px;
  font-weight: 700;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: scale(0.985);
  transition:
    opacity 0.28s var(--ease-out-expo),
    visibility 0.28s var(--ease-out-expo),
    transform 0.32s var(--ease-out-expo);
}
.drop-veil.show {
  opacity: 0.94;
  visibility: visible;
  pointer-events: auto;
  transform: scale(1);
}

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
  animation: toastSlide 0.38s var(--ease-out-expo);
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

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 820px) {
  .workspace { padding: 20px 18px; }
  .media-head { grid-template-columns: 1fr; }
  .preset-grid, .deps-row, .speed-row, .probe-grid, .metrics-bar, .tools-deck, .op-grid { grid-template-columns: repeat(2, 1fr); }
  .q-mid { grid-template-columns: 1fr; }
}
`;
