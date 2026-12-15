$ErrorActionPreference = "Stop"
$base = "https://mohamed-salem-dev.github.io/MohamedSalem"
$root = "C:\Users\Mohamed Salem\Downloads\cv-Ms"

$dirs = @(
  "$root\public\images\portrait",
  "$root\public\images\projects\_source",
  "$root\public\cv",
  "$root\public\icons"
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path $d | Out-Null }

function Get-Asset([string]$url, [string]$out) {
  if (Test-Path $out) { return }
  curl.exe -sS -L --fail --max-time 90 -o $out $url
  if ($LASTEXITCODE -ne 0) { Write-Output "FAILED: $url" }
}

Get-Asset "$base/assets/images/Mohamed%20Salem.jpg" "$root\public\images\portrait\mohamed-salem-source.jpg"
Get-Asset "$base/assets/file/Mohamed%20Salem.pdf" "$root\public\cv\Mohamed_Salem_Frontend_Engineer_cv-source.pdf"

$files = @("7adas.png") + (1..40 | ForEach-Object { "$_.png" })
foreach ($f in $files) {
  Get-Asset "$base/assets/images/projects/$f" "$root\public\images\projects\_source\$f"
}

Write-Output "Downloaded files:"
Get-ChildItem "$root\public\images\projects\_source" -File | Measure-Object | Select-Object -ExpandProperty Count
Get-Item "$root\public\images\portrait\mohamed-salem-source.jpg" | Select-Object Name, Length
Get-Item "$root\public\cv\Mohamed_Salem_Frontend_Engineer_cv-source.pdf" | Select-Object Name, Length
