param([switch]$Production)

# Script de build: compile src/ vers dist/ pour production

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootPath = Split-Path -Parent $scriptPath
$srcPath = Join-Path $rootPath "src"
$distPath = Join-Path $rootPath "dist"

Write-Host "🔨 Build Portfolio" -ForegroundColor Cyan
Write-Host "Source: $srcPath"
Write-Host "Dest:   $distPath"

# Créer dist/ s'il n'existe pas
if (-not (Test-Path $distPath)) {
    New-Item -ItemType Directory -Path $distPath -Force | Out-Null
    Write-Host "✓ Dossier dist/ créé"
}

# Copier tous les fichiers
Copy-Item -Path "$srcPath\*" -Destination $distPath -Recurse -Force

Write-Host "`n✅ Build terminé" -ForegroundColor Green
Write-Host "Les fichiers sont prêts dans: $distPath"
Write-Host "`nProchaine étape: .\scripts\deploy.ps1"
