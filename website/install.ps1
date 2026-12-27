# Nazzel Desktop App - Official Windows Installer
# Usage: irm https://itsmhmod.github.io/nazzel/install.ps1 | iex

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Repo   = 'Itsmhmod/nazzel'
$ApiUrl = "https://api.github.com/repos/$Repo/releases/latest"

Write-Host ''
Write-Host '  +--------------------------------------------------+' -ForegroundColor DarkCyan
Write-Host '  |  NAZZEL  -  Desktop Media Downloader & Studio    |' -ForegroundColor Cyan
Write-Host '  |  Official SHA-256 Verified Windows Installer     |' -ForegroundColor DarkGray
Write-Host '  +--------------------------------------------------+' -ForegroundColor DarkCyan
Write-Host ''

$Headers = @{ 'User-Agent' = 'Nazzel-Installer' }

Write-Host '  [1/4] Checking latest release...' -ForegroundColor Gray
$Release = Invoke-RestMethod -Uri $ApiUrl -Headers $Headers
$Tag     = $Release.tag_name

$SetupAsset = $Release.assets | Where-Object { $_.name -match 'Windows-Setup\.exe$' } | Select-Object -First 1
$SumsAsset  = $Release.assets | Where-Object { $_.name -eq 'DESKTOP_SHA256SUMS.txt' } | Select-Object -First 1

if (-not $SetupAsset) {
    throw "Could not find Windows Setup installer in release $Tag."
}
if (-not $SumsAsset) {
    throw "Security check failed: DESKTOP_SHA256SUMS.txt is missing from release $Tag."
}

$TotalBytes = [int64]$SetupAsset.size
$TotalMb    = [Math]::Round($TotalBytes / 1MB, 1)
Write-Host "        Found Nazzel $Tag  ($($SetupAsset.name) - $TotalMb MB)" -ForegroundColor Green

# Pick a staging directory with enough free disk space (auto-fallback if C: is full)
$NeededBytes = $TotalBytes + (25 * 1MB)
$BaseTemp = if ($env:NAZZEL_TEMP_DIR) { $env:NAZZEL_TEMP_DIR } else { [System.IO.Path]::GetTempPath() }
try {
    $RootDrive = [System.IO.Path]::GetPathRoot($BaseTemp)
    $DriveInfo = New-Object System.IO.DriveInfo($RootDrive)
    if ($DriveInfo.AvailableFreeSpace -lt $NeededBytes) {
        $AltDrive = [System.IO.DriveInfo]::GetDrives() |
            Where-Object { $_.IsReady -and $_.DriveType -eq 'Fixed' -and $_.AvailableFreeSpace -ge $NeededBytes } |
            Sort-Object AvailableFreeSpace -Descending |
            Select-Object -First 1
        if ($AltDrive) {
            $BaseTemp = Join-Path $AltDrive.RootDirectory.FullName 'nazzel-temp'
            Write-Host "        Note: Low space on $RootDrive - staging download on $($AltDrive.Name)" -ForegroundColor Yellow
        } else {
            $FreeMb = [Math]::Round($DriveInfo.AvailableFreeSpace / 1MB, 1)
            $ReqMb  = [Math]::Round($NeededBytes / 1MB, 1)
            throw "Not enough free disk space on $RootDrive ($FreeMb MB free, need at least $ReqMb MB)."
        }
    }
} catch {
    if ($_.Exception.Message -like 'Not enough free disk space*') { throw }
}

$WorkDir = Join-Path $BaseTemp ("nazzel-install-" + [Guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null

$InstallerPath = Join-Path $WorkDir $SetupAsset.name
$SumsPath      = Join-Path $WorkDir $SumsAsset.name

function Download-WithProgress {
    param(
        [string]$Url,
        [string]$Destination,
        [int64]$ExpectedBytes
    )

    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.UserAgent = 'Nazzel-Installer'
    $req.AllowAutoRedirect = $true
    $resp = $req.GetResponse()
    try {
        $total = $resp.ContentLength
        if ($total -le 0) { $total = $ExpectedBytes }

        $inStream  = $resp.GetResponseStream()
        $outStream = [System.IO.File]::Create($Destination)
        try {
            $buffer     = New-Object byte[] 65536
            $downloaded = [int64]0
            $sw         = [System.Diagnostics.Stopwatch]::StartNew()
            $lastDraw   = -1000
            $barWidth   = 28

            while (($read = $inStream.Read($buffer, 0, $buffer.Length)) -gt 0) {
                $outStream.Write($buffer, 0, $read)
                $downloaded += $read

                $nowMs = $sw.ElapsedMilliseconds
                if (($nowMs - $lastDraw) -ge 90 -or $downloaded -ge $total) {
                    $lastDraw = $nowMs
                    $pct = if ($total -gt 0) { [Math]::Min(100, [int][Math]::Floor(($downloaded * 100.0) / $total)) } else { 0 }
                    $filled = [int][Math]::Floor(($pct * $barWidth) / 100.0)
                    $bar = ('#' * $filled) + ('-' * ($barWidth - $filled))
                    $dlMb = [Math]::Round($downloaded / 1MB, 1)
                    $totMb = [Math]::Round($total / 1MB, 1)
                    $sec = [Math]::Max(0.1, $sw.Elapsed.TotalSeconds)
                    $mbps = [Math]::Round(($downloaded / 1MB) / $sec, 1)
                    $line = "        [$bar]  {0,3}%  |  {1,5:N1} / {2:N1} MB  |  {3:N1} MB/s   " -f $pct, $dlMb, $totMb, $mbps
                    Write-Host "`r$line" -NoNewline -ForegroundColor Cyan
                }
            }
            Write-Host ''
        } finally {
            $outStream.Close()
            $inStream.Close()
        }
    } finally {
        $resp.Close()
    }
}

try {
    Write-Host '  [2/4] Downloading SHA-256 checksums...' -ForegroundColor Gray
    $ProgressPreference = 'SilentlyContinue'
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
        Write-Host "        [DRY RUN] Verified release $Tag and SHA-256 entry: $ExpectedHash" -ForegroundColor Yellow
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $WorkDir
        return
    }

    Write-Host "  [3/4] Downloading $($SetupAsset.name)..." -ForegroundColor Gray
    Download-WithProgress -Url $SetupAsset.browser_download_url -Destination $InstallerPath -ExpectedBytes $TotalBytes

    Write-Host '  [4/4] Verifying SHA-256 integrity...' -ForegroundColor Gray
    $ActualHash = (Get-FileHash -Path $InstallerPath -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($ActualHash -ne $ExpectedHash) {
        Remove-Item -Force -ErrorAction SilentlyContinue $InstallerPath
        throw "SHA-256 mismatch! Expected $ExpectedHash, got $ActualHash. Aborting installation."
    }

    $ShortHash = $ActualHash.Substring(0, 16)
    Write-Host "        [OK] SHA-256 verified ($ShortHash...)" -ForegroundColor Green

    if ($env:NAZZEL_NO_LAUNCH -eq '1') {
        Write-Host '        [TEST] Download & SHA-256 verification passed completely.' -ForegroundColor Yellow
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $WorkDir
        return
    }

    Write-Host ''
    if ($env:NAZZEL_SILENT -eq '1') {
        Write-Host '  Running silent unattended installation...' -ForegroundColor Cyan
        Start-Process -FilePath $InstallerPath -ArgumentList '/S' -Wait
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $WorkDir
    } else {
        Write-Host '  Launching Nazzel Setup wizard...' -ForegroundColor Cyan
        Start-Process -FilePath $InstallerPath
    }
    Write-Host ''
    Write-Host '  +--------------------------------------------------+' -ForegroundColor DarkGreen
    Write-Host "  |  Nazzel $Tag is ready to install!               |" -ForegroundColor Green
    Write-Host '  |  After setup, open Nazzel from your Desktop      |' -ForegroundColor Gray
    Write-Host '  |  shortcut or Start Menu -> "Nazzel".             |' -ForegroundColor Gray
    Write-Host '  +--------------------------------------------------+' -ForegroundColor DarkGreen
    Write-Host ''
} catch {
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $WorkDir
    Write-Host ''
    Write-Host "  ERROR: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ''
    exit 1
}
