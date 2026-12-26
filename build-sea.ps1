$ErrorActionPreference = 'Stop'

npm run bundle

$config = @{
    main = "dist/bundle.mjs"
    output = "sea-prep.blob"
    disableExperimentalSEAWarning = $true
}
$config | ConvertTo-Json | Out-File -FilePath sea-config.json -Encoding utf8

node --experimental-sea-config sea-config.json

Copy-Item (Get-Command node).Source -Destination nazzel.exe -Force

npx postject nazzel.exe NODE_SEA_BLOB sea-prep.blob --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2

Write-Host "Built nazzel.exe successfully!"
