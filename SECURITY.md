# Security Policy

## Supported Versions

We currently provide support and security updates for the latest stable release only.

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |
| < 0.1   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability in Nazzel, please report it privately by opening a GitHub Security Advisory on the [Nazzel repository](https://github.com/Itsmhmod/nazzel/security/advisories) or reaching out directly to the maintainers. Do not disclose the vulnerability publicly until it has been patched.

We aim to respond to security reports within 72 hours.

## Desktop Application & Release Security

Nazzel is designed with defense-in-depth across its desktop runtime, local backend, and release pipeline:

1. **Electron Renderer Isolation**: The desktop window runs with `contextIsolation: true`, `nodeIntegration: false`, and `sandbox: true`, exposing only a minimal IPC bridge via `electron/preload.cjs`. External links are denied from spawning app windows and safely handed off to the OS browser.
2. **Authenticated Loopback API**: The local desktop backend binds exclusively to `127.0.0.1` and requires a per-session random `X-Nazzel-Token` header on all API and SSE requests.
3. **Safe Process Execution**: All external binary invocations (`yt-dlp`, `ffmpeg`, `ffprobe`) execute with `shell: false`, explicit argument arrays, and `--` option-injection sentinels.
4. **Output Path Confinement**: Download and conversion destinations are canonicalized and confined to authorized directories to prevent path-traversal and sibling-prefix escapes.
5. **Checksum-Verified Dependencies & Releases**: Auto-installed tools (`yt-dlp`, `FFmpeg`, `FFprobe`, `Deno`) and official desktop installers (`DESKTOP_SHA256SUMS.txt`) are verified with SHA-256 checksums before activation.
6. **No Embedded Secrets**: Release builds are produced on GitHub-hosted native runners with zero embedded credentials, `.env` files, or telemetry.
