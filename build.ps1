# 🔨 Build simple - Lance ce script pour compiler
# Utilisation:
#   .\build.ps1          → Build une fois
#   .\build.ps1 -Watch  → Watch mode (recompile à chaque changement)

param(
    [switch]$Watch = $false
)

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
& "$scriptPath\scripts\build-prod.ps1" @PSBoundParameters
