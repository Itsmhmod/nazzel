# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
