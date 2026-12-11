$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $PSScriptRoot
$zipPath = Join-Path $root "Mohamed-Salem-Premium-Portfolio.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

$excludedDirs = @("node_modules", ".next", ".git", "out", "build", "_source", ".turbo")
$excludedFiles = @(
  "Mohamed-Salem-Premium-Portfolio.zip",
  "mohamed-salem-source.jpg",
  "mohamed-salem-cv-source.pdf",
  "ibm-plex-sans-arabic-arabic.woff2",
  "ibm-plex-sans-arabic-latin.woff2"
)

$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  Get-ChildItem -LiteralPath $root -Recurse -File -Force | ForEach-Object {
    $relative = $_.FullName.Substring($root.Length + 1)
    $parts = $relative -split "[\\/]"
    $inExcludedDir = $parts | Where-Object { $excludedDirs -contains $_ }
    if ($inExcludedDir) { return }
    if ($excludedFiles -contains $_.Name) { return }
    if ($_.Extension -eq ".tsbuildinfo") { return }

    $entry = $zip.CreateEntry($relative.Replace("\", "/"), [System.IO.Compression.CompressionLevel]::Optimal)
    $stream = $entry.Open()
    $fileStream = [System.IO.File]::OpenRead($_.FullName)
    try { $fileStream.CopyTo($stream) }
    finally { $fileStream.Dispose(); $stream.Dispose() }
  }
}
finally { $zip.Dispose() }

$info = Get-Item $zipPath
Write-Output "Created: $($info.FullName)"
Write-Output "Size: $([math]::Round($info.Length / 1MB, 2)) MB"
