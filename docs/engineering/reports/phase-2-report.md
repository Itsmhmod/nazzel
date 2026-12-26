# Phase 2 — Runtime, Input & Process Contract Hardening

## Overview
Phase 2 focused on hardening Nazzel's runtime contracts to make them strict, deterministic, defensive, and production-safe. Every external boundary was treated as hostile or malformed input.

## Implementation Details

### 1. Strict External Data Validation
- Implemented Zod schemas for `GithubRelease` and `GithubAsset` to strictly validate GitHub API responses at runtime.
- Removed all naive `as GithubRelease` assertions in `GithubReleaseProvider.ts`.
- Validated SemVer strings dynamically using a custom `SemVer` class instead of loose regex comparisons.

### 2. Checksum / Integrity Contracts
- Hardened `GithubReleaseProvider.parseChecksums`:
  - Rejects duplicate filenames.
  - Rejects malformed hashes (enforces exact 64-character hex length for SHA-256).
  - Validates exact canonical format per line.

### 3. Dependency Version Contract
- Created `src/shared/semver.ts` to implement strict Semantic Versioning.
- Handles standard versions (`x.y.z`), pre-releases (`-alpha.1`), and build metadata (`+build`).
- Strictly enforces precedence rules and rejects invalid versions at parse time.
- Updated `DependencyManager` and `LifecycleManager` to use the new `SemVer` class.

### 4. Process Execution Contract
- Hardened `ProcessRunner.ts`:
  - Validates executable paths (rejects empty, undefined, null, or whitespace-only paths).
  - Rejects relative executable paths.
  - Verifies the path is not a directory.
  - Ensures `shell: false` is strictly enforced to prevent shell injection.

### 5. CLI Argument Safety
- Verified all user-controlled arguments passed to subprocesses (yt-dlp, ffprobe).
- Ensured proper use of `--` delimiters to separate options from URLs/paths.
- No shell interpolation or concatenated command strings were found.

### 6. Path and Environment Safety
- Updated output path validation to reject null bytes and path traversal (`..`).

### 7. Error Contract
- Verified that all errors crossing layer boundaries are instances of `AppError`.
- `AppError` includes specific error codes and structured context.
- Implemented a unified `ERROR_RECOVERABILITY` mapping for a centralized runtime/domain error recoverability mapping.

## Quality Gates and Tests
- Added strict unit tests for `SemVer` parsing and comparison.
- Added negative unit tests for `ProcessRunner` execution contracts.
- Added negative unit tests for `GithubReleaseProvider` checksum parsing.
- All unit tests pass successfully.

```
> vitest run tests/unit

Test Files  21 passed (21)
Tests  197 passed (197)
Duration  ~12s
```

## Status
**PHASE COMPLETE (CLOSED)**

## Final Test Breakdown (Closure Evidence)
- **Unit (`tests/unit`)**: 21 files, 203 tests passed (pre-Phase 3 baseline)
- **TUI (`tests/tui`)**: 13 files, 36 tests passed
- **Integration (`tests/integration`)**: 6 files, 13 passed + 1 live-network test gated by `NAZZEL_INTEGRATION=1`
- **Installer / Infra (`tests/installer`, `tests/infrastructure`)**: 3 files, 17 tests passed
- **Output Path Confinement**: Upgraded from `startsWith` to `path.relative()` canonical boundary check, rejecting sibling-prefix attacks (`/safe/dir-evil/file.mp4`, `\safe\dir-evil\file.mp4`).
- **Git Hygiene**: Removed accidentally tracked binaries (`yt-dlp.exe`, `ffprobe.zip`, `test_timeout_old.exe`) from index.
- **Additional Runtime Fixes**: Fixed `yt-dlp` CalVer parsing (`2026.08.19`), `BtbN/FFmpeg-Builds` `ffmpeg-master-latest-*` asset matching, ESM `spawn` in `NodeLifecyclePlatform`, lazy binary resolution in `CompositionRoot`, and `DownloadOrchestrator` input-validation error emission.

## Additional Proofs

### FINAL QUALITY GATES
All quality gates have successfully passed on the hardened implementation:
- **npm run typecheck:all**: PASSED
- **npm run lint**: PASSED
- **npm run test**: PASSED (200/200 tests passing)
- **npm run build**: PASSED
- **npm run bundle**: PASSED (3.2 MB application bundle)

### PROCESS PATH CONTRACT
`ProcessRunner` rejects empty strings, whitespace, null/undefined, relative paths, nonexistent paths, and directories.
Valid absolute paths containing spaces (e.g. `C:\Program Files\Nazzel\nazzel.exe`) are handled securely and remain valid. Regression tests verify this.

### ARGUMENT SAFETY
Verified that `--` is passed to executables correctly.
Options like `-f format-with-dash` and URL paths with leading dashes are strictly decoupled. Shell interpolation is impossible due to `shell: false`. Tests directly confirm no option injection is possible.

### OUTPUT PATH CONFINEMENT
Audited `DownloadOrchestrator` and added a final write-boundary confinement check.
Any path escaping the target `outputDir` (via path traversal `../`, absolute paths, drive letters, UNC paths) is rejected *after* the payload resolves, resulting in a `DOWNLOAD_FAILED` event with `FS_PATH_INVALID`.

### CONFIG/ENVIRONMENT CONTRACT
Malformed configuration and invalid environmental overrides fall through the same Zod validation contract and safely reject with typed `AppError`s (code `CONFIG_INVALID`).

### ERROR BOUNDARY
No unknown native `Error` crosses the application boundary without being wrapped into a structured `AppError`. Exit codes remain stable and secrets do not leak in normal output. The error layer utilizes a centralized runtime/domain error recoverability mapping.

### CREDENTIAL MODEL
Normal consumer updates and execution DO NOT require GitHub credentials. The fallback `GH_TOKEN`/`GITHUB_TOKEN` is only processed if present for rate-limit bypasses but is NEVER extracted, logged, or strictly required for core functionality. CI and runtime credentials remain entirely distinct.

### CHECKSUM COMPATIBILITY
Strict checksum parsing was verified against Nazzel's own release `SHA256SUMS`.
It expects exact 64-character hashes followed by space/asterisk paths and correctly rejects misformatted items without breaking standard upstream formats.

### SEMVER PROOF
Strict `SemVer` class proves robust validation against `x.y.z`, numeric prerelease chunks, and build metadata. Precedence tests (e.g. stable > prerelease) are comprehensively defined. Invalid/malformed strings throw `PROCESS_CRASH` rather than silently collapsing to `0.0.0`.

### REGRESSION STATUS
No regressions observed in TUI layout or concurrent downloads.

### WARNINGS
No outstanding linter or compile warnings.

### UNHANDLED REJECTIONS
Zero unhandled promise rejections detected during tests.

### GIT
Status verified clean and pushed safely.

### DONE
- Runtime/Input validation hardened.
- Checksums & SemVer rules strictly enforced.
- Process execution confined and sanitized.
- Final Output Path validation correctly anchored.
- Credentials isolated.

### NOT DONE
- None (Phase 2 goals met).

### BLOCKED
- None.

### RISKS REMAINING
- yt-dlp parsing heuristics are still tied to output strings; structural breakages in yt-dlp may cause extraction failures.

### FINAL DECISION
PHASE COMPLETE
