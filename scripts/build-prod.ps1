# Build production - Copie et prepare les assets
# Lance ce script pour compiler pour la production

param(
    [switch]$Watch = $false
)

$sourceDir = "www"
$distDir = "dist"

Write-Host "[BUILD] Portfolio Compilation" -ForegroundColor Cyan
Write-Host ""

# 1. Nettoyer dist/
Write-Host "[1] Cleaning dist/ directory..." -ForegroundColor Yellow
if (Test-Path $distDir) {
    Remove-Item $distDir -Recurse -Force
}
New-Item -ItemType Directory -Path $distDir -Force > $null
New-Item -ItemType Directory -Path "$distDir/js" -Force > $null
New-Item -ItemType Directory -Path "$distDir/css" -Force > $null
New-Item -ItemType Directory -Path "$distDir/img" -Force > $null
Write-Host "[OK] Cleaned" -ForegroundColor Green

# 2. Copier HTML
Write-Host "[2] Copying HTML..." -ForegroundColor Yellow
Get-ChildItem "$sourceDir/*.html" | ForEach-Object {
    Copy-Item $_.FullName "$distDir/$($_.Name)" -Force
}
Write-Host "[OK] HTML copied" -ForegroundColor Green

# 3. Copier CSS
Write-Host "[3] Copying CSS..." -ForegroundColor Yellow
if (Test-Path "$sourceDir/css") {
    Get-ChildItem "$sourceDir/css/*.css" | ForEach-Object {
        Copy-Item $_.FullName "$distDir/css/$($_.Name)" -Force
    }
}
Write-Host "[OK] CSS copied" -ForegroundColor Green

# 4. Copier JS
Write-Host "[4] Copying JavaScript..." -ForegroundColor Yellow
if (Test-Path "$sourceDir/js") {
    Get-ChildItem "$sourceDir/js/*.js" | ForEach-Object {
        Copy-Item $_.FullName "$distDir/js/$($_.Name)" -Force
    }
}
Write-Host "[OK] JS copied" -ForegroundColor Green

# 5. Copier images
Write-Host "[5] Copying images..." -ForegroundColor Yellow
if (Test-Path "$sourceDir/img") {
    Copy-Item "$sourceDir/img/*" "$distDir/img/" -Recurse -Force
}
Write-Host "[OK] Images copied" -ForegroundColor Green

# 6. Copier autres assets
Write-Host "[6] Copying assets..." -ForegroundColor Yellow
Copy-Item "$sourceDir/.htaccess" "$distDir/" -Force -ErrorAction SilentlyContinue
Write-Host "[OK] Assets copied" -ForegroundColor Green

# Stats
$distSize = (Get-ChildItem $distDir -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB
$distSize = [math]::Round($distSize, 2)
$fileCount = (Get-ChildItem $distDir -Recurse -File).Count

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "[SUCCESS] Build completed!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Directory: $distDir" -ForegroundColor Cyan
Write-Host "Size: $distSize MB" -ForegroundColor Cyan
Write-Host "Files: $fileCount" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ready to deploy: .\scripts\deploy.ps1" -ForegroundColor Yellow
Write-Host ""
