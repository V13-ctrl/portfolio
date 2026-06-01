# Setup npm + compilation automatique
# Lance ce script UNE FOIS pour tout configurer

$nodePath = "C:\Program Files\nodejs"
$npm = "$nodePath\npm.cmd"

Write-Host "🚀 Setup Portfolio - Compilation Automatique" -ForegroundColor Green
Write-Host ""

# 1. Ajouter Node.js au PATH système
Write-Host "1️⃣  Configuration du PATH..." -ForegroundColor Yellow
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
if ($currentPath -notlike "*nodejs*") {
    [Environment]::SetEnvironmentVariable("Path", "$currentPath;$nodePath", "Machine")
    Write-Host "✅ Node.js ajouté au PATH système" -ForegroundColor Green
    Write-Host "   (redémarrage PowerShell nécessaire après)" -ForegroundColor Gray
} else {
    Write-Host "✅ Node.js déjà dans le PATH" -ForegroundColor Green
}

Write-Host ""

# 2. Initialiser package.json si besoin
if (-not (Test-Path "package.json")) {
    Write-Host "2️⃣  Création package.json..." -ForegroundColor Yellow
    & $npm init -y
    Write-Host "✅ package.json créé" -ForegroundColor Green
} else {
    Write-Host "2️⃣  package.json existe déjà" -ForegroundColor Green
}

Write-Host ""

# 3. Installer dépendances
Write-Host "3️⃣  Installation des dépendances..." -ForegroundColor Yellow
$env:Path += ";$nodePath"
& $npm install --save esbuild
Write-Host "✅ esbuild installé" -ForegroundColor Green

Write-Host ""

# 4. Créer scripts npm
Write-Host "4️⃣  Configuration des scripts..." -ForegroundColor Yellow

$packageJson = Get-Content "package.json" -Raw | ConvertFrom-Json
$packageJson.scripts = @{
    "build" = "esbuild www/js/scripts.js --bundle --minify --outfile=dist/js/bundle.js"
    "dev" = "esbuild www/js/scripts.js --bundle --outfile=dist/js/bundle.js --watch"
}
$packageJson | ConvertTo-Json | Set-Content "package.json"
Write-Host "✅ Scripts npm configurés" -ForegroundColor Green

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "✨ Setup terminé!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Commandes disponibles:" -ForegroundColor Cyan
Write-Host "  npm run build   → Compiler une fois" -ForegroundColor White
Write-Host "  npm run dev     → Watch mode (compile à chaque changement)" -ForegroundColor White
Write-Host ""
Write-Host "⚠️  Redémarrez PowerShell avant d'utiliser npm!" -ForegroundColor Yellow
Write-Host ""
