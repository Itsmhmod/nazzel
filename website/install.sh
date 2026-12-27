#!/usr/bin/env bash
# Nazzel Desktop App — Official macOS & Linux Installer
# Usage: curl -fsSL https://itsmhmod.github.io/nazzel/install.sh | bash

set -euo pipefail

REPO="Itsmhmod/nazzel"
API_URL="https://api.github.com/repos/${REPO}/releases/latest"

printf '\n  \033[1;36mNazzel Desktop App Installer\033[0m\n'
printf '  ----------------------------\n'

OS="$(uname -s)"
ARCH="$(uname -m)"

case "${OS}" in
  Darwin)
    case "${ARCH}" in
      arm64|aarch64) ASSET_PATTERN='macOS-arm64\.dmg$' ;;
      x86_64|amd64)  ASSET_PATTERN='macOS-x64\.dmg$' ;;
      *) echo "ERROR: Unsupported macOS architecture: ${ARCH}" >&2; exit 1 ;;
    esac
    ;;
  Linux)
    case "${ARCH}" in
      x86_64|amd64) ASSET_PATTERN='\.AppImage$' ;;
      *) echo "ERROR: Unsupported Linux architecture for AppImage: ${ARCH}" >&2; exit 1 ;;
    esac
    ;;
  *)
    echo "ERROR: Unsupported OS: ${OS}. For Windows, run:" >&2
    echo "  irm https://itsmhmod.github.io/nazzel/install.ps1 | iex" >&2
    exit 1
    ;;
esac

printf '[1/4] Fetching latest release metadata...\n'
JSON="$(curl -fsSL -H 'User-Agent: Nazzel-Installer' "${API_URL}")"
TAG="$(printf '%s\n' "${JSON}" | grep -m1 '"tag_name"' | sed -E 's/.*"tag_name":[[:space:]]*"([^"]+)".*/\1/')"

ASSET_URL="$(printf '%s\n' "${JSON}" | grep '"browser_download_url"' | sed -E 's/.*"browser_download_url":[[:space:]]*"([^"]+)".*/\1/' | grep -E "${ASSET_PATTERN}" | head -n1 || true)"
SUMS_URL="$(printf '%s\n' "${JSON}" | grep '"browser_download_url"' | sed -E 's/.*"browser_download_url":[[:space:]]*"([^"]+)".*/\1/' | grep 'DESKTOP_SHA256SUMS\.txt$' | head -n1 || true)"

if [ -z "${ASSET_URL}" ]; then
  echo "ERROR: Could not find matching release asset for ${OS} (${ARCH}) in ${TAG}." >&2
  exit 1
fi
if [ -z "${SUMS_URL}" ]; then
  echo "ERROR: Security check failed — DESKTOP_SHA256SUMS.txt missing from ${TAG}." >&2
  exit 1
fi

ASSET_NAME="$(basename "${ASSET_URL}")"
printf '      Found Nazzel %s (%s)\n' "${TAG}" "${ASSET_NAME}"

WORKDIR="$(mktemp -d)"
trap 'rm -rf "${WORKDIR}"' EXIT

printf '[2/4] Downloading SHA-256 checksums...\n'
curl -fsSL -H 'User-Agent: Nazzel-Installer' -o "${WORKDIR}/DESKTOP_SHA256SUMS.txt" "${SUMS_URL}"

EXPECTED_HASH="$(grep -F " ${ASSET_NAME}" "${WORKDIR}/DESKTOP_SHA256SUMS.txt" | awk '{print $1}' | head -n1 | tr '[:upper:]' '[:lower:]')"
if [ -z "${EXPECTED_HASH}" ] || [ "${#EXPECTED_HASH}" -ne 64 ]; then
  echo "ERROR: Security check failed — no valid SHA-256 entry for ${ASSET_NAME}." >&2
  exit 1
fi

printf '[3/4] Downloading %s...\n' "${ASSET_NAME}"
curl -fL --progress-bar -H 'User-Agent: Nazzel-Installer' -o "${WORKDIR}/${ASSET_NAME}" "${ASSET_URL}"

printf '[4/4] Verifying SHA-256 integrity...\n'
if command -v sha256sum >/dev/null 2>&1; then
  ACTUAL_HASH="$(sha256sum "${WORKDIR}/${ASSET_NAME}" | awk '{print $1}' | tr '[:upper:]' '[:lower:]')"
elif command -v shasum >/dev/null 2>&1; then
  ACTUAL_HASH="$(shasum -a 256 "${WORKDIR}/${ASSET_NAME}" | awk '{print $1}' | tr '[:upper:]' '[:lower:]')"
else
  echo "ERROR: Neither sha256sum nor shasum found." >&2
  exit 1
fi

if [ "${ACTUAL_HASH}" != "${EXPECTED_HASH}" ]; then
  echo "ERROR: SHA-256 mismatch! Expected ${EXPECTED_HASH}, got ${ACTUAL_HASH}." >&2
  exit 1
fi
printf '      SHA-256 verified!\n'

if [ "${OS}" = "Darwin" ]; then
  MOUNT_DIR="${WORKDIR}/mnt"
  mkdir -p "${MOUNT_DIR}"
  hdiutil attach "${WORKDIR}/${ASSET_NAME}" -mountpoint "${MOUNT_DIR}" -nobrowse -quiet
  APP_SRC="$(find "${MOUNT_DIR}" -maxdepth 2 -name '*.app' | head -n1)"
  if [ -z "${APP_SRC}" ]; then
    hdiutil detach "${MOUNT_DIR}" -quiet || true
    echo "ERROR: Could not locate .app bundle inside DMG." >&2
    exit 1
  fi
  TARGET_APPS="/Applications"
  if [ ! -w "${TARGET_APPS}" ]; then
    TARGET_APPS="${HOME}/Applications"
    mkdir -p "${TARGET_APPS}"
  fi
  rm -rf "${TARGET_APPS}/Nazzel.app"
  cp -R "${APP_SRC}" "${TARGET_APPS}/Nazzel.app"
  hdiutil detach "${MOUNT_DIR}" -quiet || true
  printf '\n  \033[1;32mNazzel %s installed to %s/Nazzel.app!\033[0m\n' "${TAG}" "${TARGET_APPS}"
  printf '  Launch anytime with: open -a Nazzel\n\n'
else
  BIN_DIR="${HOME}/.local/bin"
  APP_DIR="${HOME}/.local/share/applications"
  mkdir -p "${BIN_DIR}" "${APP_DIR}"
  mv "${WORKDIR}/${ASSET_NAME}" "${BIN_DIR}/nazzel"
  chmod +x "${BIN_DIR}/nazzel"
  cat > "${APP_DIR}/nazzel.desktop" <<EOF
[Desktop Entry]
Name=Nazzel
Comment=Precision Open-Source Media Downloader & Offline FFmpeg Studio
Exec=${BIN_DIR}/nazzel %U
Terminal=false
Type=Application
Categories=AudioVideo;Video;Network;
EOF
  printf '\n  \033[1;32mNazzel %s installed to %s/nazzel!\033[0m\n' "${TAG}" "${BIN_DIR}"
  printf '  Run anytime with: %s/nazzel\n\n' "${BIN_DIR}"
fi
