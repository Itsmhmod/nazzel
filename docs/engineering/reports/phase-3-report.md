# Phase 3 — Production Downloader Rewrite

## Overview
Phase 3 rewrote `src/infrastructure/dependencies/Downloader.ts` and expanded `IArtifactDownloader` (`DownloadOptions`) to provide a production-safe, fault-tolerant, atomic artifact downloader used across dependency installation and self-update flows.

## Key Engineering Changes

### 1. Atomic Staging & Zero Partial Artifacts
- Downloads never write directly to `destination`.
- Data streams into a unique sibling temp file (`<destination>.part.<pid>.<ts>.<rand>`).
- On any failure or cancellation, the reader is cancelled, the write stream is closed/destroyed, and the `.part` file is removed. Pre-existing files at `destination` are never corrupted.
- Promotion to `destination` happens via atomic `fs.promises.rename` only after the file descriptor is completely flushed/closed, `Content-Length` is verified, and SHA-256 matches.

### 2. Stream Lifecycle, Backpressure & Completeness
- Enforces write backpressure (`write` + `drain`) with stream `'error'` propagation.
- Detects truncated downloads when an uncompressed `Content-Length` header is present and `downloaded !== total`.
- Performs case-insensitive SHA-256 verification before promotion (`VERIFY_FAILURE` on mismatch, never retried).

### 3. Timeouts, Cancellation & Protocol Security
- Separates **total timeout** (`timeoutMs`) from **inactivity stall timeout** (`inactivityTimeoutMs`, default 30s, reset per chunk) so large downloads succeed while stalled connections abort promptly.
- Supports external `AbortSignal` cancellation (`CANCELLED`, never retried).
- Enforces HTTPS-only URLs by default (`CONFIG_INVALID` on `http://` or non-HTTPS schemes) and validates every redirect hop manually (`redirect: 'manual'`, max 5 hops) to block HTTPS-to-HTTP downgrade attacks.

### 4. Resilient Retry Policy
- Retries transient failures (`408`, `429`, `500`, `502`, `503`, `504`, network exceptions, truncated streams, stall timeouts) with exponential backoff and `Retry-After` support.
- Never retries non-transient failures (`404`, `403`, `VERIFY_FAILURE`, `CANCELLED`, `CONFIG_INVALID`, `FS_WRITE_FAILED`).

## Verification & Fault-Injection Tests
Replaced mocked-`fs` tests in `tests/unit/infrastructure/dependencies/Downloader.test.ts` with 12 real-filesystem + fault-injection tests covering:
- Multi-chunk atomic download & progress reporting with zero leftover `.part` files
- Case-insensitive SHA-256 verification
- Checksum mismatch preservation of existing destination file (no retry)
- Truncated `Content-Length` detection & retry recovery
- Non-retryable `404` vs retryable `503`/`429` (`Retry-After`)
- Fetch exception retry exhaustion
- Total `timeoutMs` abort & cleanup
- Mid-stream `inactivityTimeoutMs` stall abort & cleanup
- External `AbortSignal` cancellation (no retry) & cleanup
- HTTPS-only enforcement & HTTPS-to-HTTP redirect downgrade blocking
- Safe HTTPS redirect following

## Status
**PHASE COMPLETE (CLOSED)**
