param([switch]$Watch, [switch]$Production)

$root = Split-Path -Parent $PSScriptRoot

if ($Watch) {
    Write-Host "👀 Watch mode — bundle.js regeneré à chaque changement" -ForegroundColor Cyan
    npx esbuild "$root/www/js/scripts.js" --bundle --format=iife --outfile="$root/www/js/bundle.js" --sourcemap --watch
} elseif ($Production) {
    Write-Host "🔨 Build prod → dist/" -ForegroundColor Cyan
    node "$root/scripts/build-esbuild.mjs"
} else {
    Write-Host "🔨 Build prod → dist/" -ForegroundColor Cyan
    node "$root/scripts/build-esbuild.mjs"
}
