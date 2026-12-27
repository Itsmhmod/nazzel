# Contributing to Nazzel

Thank you for your interest in contributing to **Nazzel**! Whether it's a bug fix, a new Media Tools Studio utility, translation improvement, or cross-platform polish, every contribution is welcome.

## Development Setup

Requirements: **Node.js 22+** and **npm**.

```bash
git clone https://github.com/Itsmhmod/nazzel.git
cd nazzel
npm ci
npm run build
npm run desktop
```

## Architecture Boundaries

Nazzel enforces clean layered architecture via ESLint (`eslint.config.js`):

- `src/domain/` — Pure types, errors, events, constants (zero external dependencies).
- `src/application/` — Orchestration, queue, config, history, recovery, lifecycle (depends only on `domain`, `config`, `shared`, and interfaces).
- `src/infrastructure/` — `yt-dlp`, `FFmpeg`, `FFprobe`, filesystem, downloader, dependency manager.
- `src/desktop/` — `CompositionRoot`, local loopback HTTP + SSE API server, and UI modules.
- `electron/` — Native frameless Electron shell, system tray, and OS file/folder dialogs.

## Verification Checklist

Before opening a Pull Request, please ensure all checks pass:

```bash
npm run typecheck:all
npm run lint
npm run format:check
npm run build
npm test
```

## Security Guidelines

- Never invoke external processes with `shell: true`.
- Always pass `--` before user-supplied URLs or file paths to external binaries.
- Keep `contextIsolation: true`, `nodeIntegration: false`, and `sandbox: true` in Electron.
- Confine all output paths using canonicalized `path.relative()` checks.
