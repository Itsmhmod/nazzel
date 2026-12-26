<#
.SYNOPSIS
Nazzel Terminal Installer for Windows
https://github.com/Itsmhmod/nazzel
#>

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$Repo = "Itsmhmod/nazzel"
$InstallDir = Join-Path $env:LOCALAPPDATA "nazzel\bin"
$ExeName = "nazzel.exe"

# 1. Detect Architecture
$Arch = $env:PROCESSOR_ARCHITECTURE
if ($Arch -eq "AMD64") {
    $TargetArch = "x64"
} elseif ($Arch -eq "ARM64") {
    $TargetArch = "arm64"
} else {
    Write-Error "Unsupported architecture: $Arch"
    exit 1
}

Write-Host "=> Detecting latest stable release for windows-$TargetArch..."

# 2. Resolve Latest Release
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ReleaseApiUrl = "https://api.github.com/repos/$Repo/releases/latest"
try {
    $Release = Invoke-RestMethod -Uri $ReleaseApiUrl -UseBasicParsing
} catch {
    Write-Error "Failed to fetch release metadata. Network or rate limit issue."
    exit 1
}

$Version = $Release.tag_name.TrimStart('v')
$Tag = $Release.tag_name
Write-Host "=> Found Nazzel v$Version"

$ExactAssetName = "nazzel-$Version-windows-$TargetArch.exe"
$AssetDownloadUrl = "https://github.com/$Repo/releases/download/$Tag/$ExactAssetName"
$ChecksumsUrl = "https://github.com/$Repo/releases/download/$Tag/SHA256SUMS"

# 3. Create temp directory
$TmpDir = Join-Path ([System.IO.Path]::GetTempPath()) "nazzel-install-$(New-Guid)"
New-Item -ItemType Directory -Path $TmpDir | Out-Null

try {
    # 4. Download Binary and Checksums
    $TmpExePath = Join-Path $TmpDir $ExactAssetName
    $TmpChecksumsPath = Join-Path $TmpDir "SHA256SUMS"

    Write-Host "=> Downloading binary..."
    curl.exe --fail --proto '=https' --tlsv1.2 -# -L -o "$TmpExePath" "$AssetDownloadUrl"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to download binary from $AssetDownloadUrl"
        exit 1
    }

    Write-Host "=> Downloading checksums..."
    curl.exe --fail --proto '=https' --tlsv1.2 -sSL -o "$TmpChecksumsPath" "$ChecksumsUrl"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to download SHA256SUMS from $ChecksumsUrl"
        exit 1
    }

    # 5. Verify Integrity (fail-closed)
    Write-Host "=> Verifying integrity..."
    $Checksums = Get-Content -Path $TmpChecksumsPath
    $ExactPattern = "^[0-9a-fA-F]{64}\s+\*?" + [regex]::Escape($ExactAssetName) + "$"
    $ExpectedHashLine = $Checksums | Where-Object { $_.Trim() -match $ExactPattern } | Select-Object -First 1

    if (-not $ExpectedHashLine) {
        Write-Error "Checksum for $ExactAssetName not found or malformed in SHA256SUMS."
        exit 1
    }

    $ExpectedHash = ($ExpectedHashLine.Trim() -split '\s+')[0].Trim().ToUpper()
    if ($ExpectedHash -notmatch '^[A-F0-9]{64}$') {
        Write-Error "Malformed SHA-256 hash in SHA256SUMS."
        exit 1
    }
    $ActualHash = (Get-FileHash -Path $TmpExePath -Algorithm SHA256).Hash.ToUpper()

    if ($ExpectedHash -ne $ActualHash) {
        Write-Error "Checksum mismatch! Expected $ExpectedHash but got $ActualHash. Download may be corrupted."
        exit 1
    }
    Write-Host "=> Checksum verified."

    # 6. Install Atomically
    Write-Host "=> Installing to $InstallDir..."
    if (-not (Test-Path $InstallDir)) {
        New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
    }

    $FinalExePath = Join-Path $InstallDir $ExeName
    # Atomic replace (overwrite)
    Move-Item -Path $TmpExePath -Destination $FinalExePath -Force

    # 7. Check PATH (cleanly without empty/duplicate entries)
    $UserPath = [Environment]::GetEnvironmentVariable("PATH", "User")
    $PathEntries = @()
    if ($UserPath) {
        $PathEntries = $UserPath -split ';' | Where-Object { $_ -and $_.Trim() -ne '' }
    }
    if ($PathEntries -notcontains $InstallDir) {
        Write-Host "=> Adding $InstallDir to User PATH..."
        $NewPath = ($PathEntries + $InstallDir) -join ';'
        [Environment]::SetEnvironmentVariable("PATH", $NewPath, "User")
        $env:PATH = "$env:PATH;$InstallDir"
    }

    Write-Host "`n=> Successfully installed Nazzel v$Version."
    
    # Try running it
    & $FinalExePath --version
    
    Write-Host "=> Nazzel is ready! Run 'nazzel --help' to get started."
    Write-Host "Note: If 'nazzel' is not recognized in this current terminal window, please restart your terminal."

} finally {
    if (Test-Path $TmpDir) {
        Remove-Item -Path $TmpDir -Recurse -Force
    }
}
