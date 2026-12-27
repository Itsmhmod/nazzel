# Nazzel Desktop App — Official Windows Installer
# Usage: irm https://itsmhmod.github.io/nazzel/install.ps1 | iex

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Repo = 'Itsmhmod/nazzel'
$ApiUrl = "https://api.github.com/repos/$Repo/releases/latest"

Write-Host ''
Write-Host '  Nazzel Desktop App Installer (Windows)' -ForegroundColor Cyan
Write-Host '  --------------------------------------' -ForegroundColor DarkGray

Write-Host '[1/4] Fetching latest release metadata...' -ForegroundColor Gray
$Headers = @{ 'User-Agent' = 'Nazzel-Installer' }
$Release = Invoke-RestMethod -Uri $ApiUrl -Headers $Headers
$Tag = $Release.tag_name

$SetupAsset = $Release.assets | Where-Object { $_.name -match 'Windows-Setup\.exe$' } | Select-Object -First 1
$SumsAsset  = $Release.assets | Where-Object { $_.name -eq 'DESKTOP_SHA256SUMS.txt' } | Select-Object -First 1

if (-not $SetupAsset) {
    throw "Could not find Windows Setup installer in release $Tag."
}
if (-not $SumsAsset) {
    throw "Security check failed: DESKTOP_SHA256SUMS.txt is missing from release $Tag."
}

$SizeMb = [Math]::Round($SetupAsset.size / 1MB, 1)
Write-Host "      Found Nazzel $Tag ($($SetupAsset.name) - $SizeMb MB)" -ForegroundColor Green

$WorkDir = Join-Path ([System.IO.Path]::GetTempPath()) ("nazzel-install-" + [Guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null

$InstallerPath = Join-Path $WorkDir $SetupAsset.name
$SumsPath      = Join-Path $WorkDir $SumsAsset.name

try {
    Write-Host '[2/4] Downloading SHA-256 checksums...' -ForegroundColor Gray
    Invoke-WebRequest -Uri $SumsAsset.browser_download_url -OutFile $SumsPath -Headers $Headers -UseBasicParsing

    $ExpectedHash = $null
    foreach ($Line in (Get-Content -Path $SumsPath)) {
        if ($Line -match '^([a-fA-F0-9]{64})\s+\*?(.+)$') {
            $Hash = $Matches[1].ToLowerInvariant()
            $File = $Matches[2].Trim()
            if ($File -eq $SetupAsset.name) {
                $ExpectedHash = $Hash
                break
            }
        }
    }

    if (-not $ExpectedHash) {
        throw "Security check failed: no SHA-256 entry found for $($SetupAsset.name)."
    }

    if ($env:NAZZEL_DRY_RUN -eq '1') {
        Write-Host "      [DRY RUN] Verified release $Tag and SHA-256 entry: $ExpectedHash" -ForegroundColor Yellow
        return
    }

    Write-Host "[3/4] Downloading $($SetupAsset.name) ($SizeMb MB)..." -ForegroundColor Gray
    $ProgressPreference = 'SilentlyContinue'
    Invoke-WebRequest -Uri $SetupAsset.browser_download_url -OutFile $InstallerPath -Headers $Headers -UseBasicParsing

    Write-Host '[4/4] Verifying SHA-256 integrity...' -ForegroundColor Gray
    $ActualHash = (Get-FileHash -Path $InstallerPath -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($ActualHash -ne $ExpectedHash) {
        Remove-Item -Force -ErrorAction SilentlyContinue $InstallerPath
        throw "SHA-256 mismatch! Expected $ExpectedHash, got $ActualHash. Aborting installation."
    }

    Write-Host '      SHA-256 verified! Launching Nazzel Setup...' -ForegroundColor Green
    Start-Process -FilePath $InstallerPath
    Write-Host ''
    Write-Host "  Nazzel $Tag installer launched. Enjoy!" -ForegroundColor Cyan
    Write-Host ''
} catch {
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $WorkDir
    Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
