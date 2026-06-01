# Script de migration: réorganise les fichiers vers src/

$rootPath = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$srcPath = Join-Path $rootPath "src"

Write-Host "🔄 Migration vers src/" -ForegroundColor Cyan

# Créer la structure src/
@(
    "$srcPath",
    "$srcPath\pages",
    "$srcPath\css",
    "$srcPath\js",
    "$srcPath\images",
    "$srcPath\images\bg",
    "$srcPath\images\svg",
    "$srcPath\components"
) | ForEach-Object {
    if (-not (Test-Path $_)) {
        New-Item -ItemType Directory -Path $_ -Force | Out-Null
        Write-Host "✓ $_"
    }
}

# Migrer www/ → src/pages/
if (Test-Path "$rootPath\www\index.html") {
    Copy-Item "$rootPath\www\index.html" "$srcPath\pages\" -Force
    Write-Host "✓ HTML: www/index.html → src/pages/"
}

if (Test-Path "$rootPath\www\css") {
    Copy-Item "$rootPath\www\css\*" "$srcPath\css\" -Force -Recurse
    Write-Host "✓ CSS: www/css/ → src/css/"
}

if (Test-Path "$rootPath\www\js") {
    Copy-Item "$rootPath\www\js\*" "$srcPath\js\" -Force -Recurse
    Write-Host "✓ JS: www/js/ → src/js/"
}

# Migrer images/ → src/images/
if (Test-Path "$rootPath\images") {
    Get-ChildItem "$rootPath\images" -Exclude bg,svg | ForEach-Object {
        if ($_.PSIsContainer) {
            Copy-Item "$($_.FullName)" "$srcPath\images\" -Force -Recurse
        } else {
            Copy-Item "$($_.FullName)" "$srcPath\images\" -Force
        }
    }
    Write-Host "✓ Images: images/ → src/images/"

    if (Test-Path "$rootPath\images\bg") {
        Copy-Item "$rootPath\images\bg\*" "$srcPath\images\bg\" -Force
        Write-Host "✓ Backgrounds: images/bg/ → src/images/bg/"
    }

    if (Test-Path "$rootPath\images\svg") {
        Copy-Item "$rootPath\images\svg\*" "$srcPath\images\svg\" -Force
        Write-Host "✓ SVG: images/svg/ → src/images/svg/"
    }
}

# Migrer animation/ → src/components/
if (Test-Path "$rootPath\animation") {
    Copy-Item "$rootPath\animation\*" "$srcPath\components\" -Force
    Write-Host "✓ Animations: animation/ → src/components/"
}

# Copier fichiers isolés
if (Test-Path "$rootPath\color-palette.html") {
    Copy-Item "$rootPath\color-palette.html" "$srcPath\components\" -Force
    Write-Host "✓ color-palette.html → src/components/"
}

Write-Host "`n✅ Migration terminée!" -ForegroundColor Green
Write-Host "`n📝 Prochaines étapes:"
Write-Host "1. Vérifier que src/ contient tous vos fichiers"
Write-Host "2. Vérifier l'arborescence (index.html doit être dans src/pages/ ou src/)"
Write-Host "3. Tester: /run portfolio"
Write-Host "4. Si tout fonctionne, vous pouvez supprimer www/, images/, animation/"
