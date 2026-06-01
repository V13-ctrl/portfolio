param([switch]$DryRun)

# Script de déploiement FTP
# Charge la config et upload dist/ vers le serveur

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$configPath = Join-Path $scriptPath "ftp-config.ps1"
$rootPath = Split-Path -Parent $scriptPath
$distPath = Join-Path $rootPath "dist"

# Vérifier que ftp-config.ps1 existe
if (-not (Test-Path $configPath)) {
    Write-Host "❌ Config FTP non trouvée!" -ForegroundColor Red
    Write-Host "Étapes:"
    Write-Host "1. Copier: scripts/ftp-config.example.ps1 → scripts/ftp-config.ps1"
    Write-Host "2. Remplir vos identifiants FTP"
    Write-Host "3. Relancer ce script"
    exit 1
}

# Vérifier que dist/ existe
if (-not (Test-Path $distPath)) {
    Write-Host "❌ Dossier dist/ introuvable!" -ForegroundColor Red
    Write-Host "Exécutez d'abord: .\scripts\build.ps1"
    exit 1
}

# Charger la config
. $configPath

Write-Host "📤 Déploiement FTP" -ForegroundColor Cyan
Write-Host "Hôte:  $ftpHost"
Write-Host "User:  $ftpUser"
Write-Host "Source: $distPath"
Write-Host "Remote: $ftpRemotePath"

if ($DryRun) {
    Write-Host "`n[DRY RUN] Voici ce qui serait uploadé:" -ForegroundColor Yellow
    Get-ChildItem -Path $distPath -Recurse -File | ForEach-Object {
        $relPath = $_.FullName.Substring($distPath.Length + 1)
        Write-Host "  → $relPath"
    }
    exit 0
}

# Créer la session FTP
$cred = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)
$uri = New-Object System.Uri("ftp://$ftpHost$ftpRemotePath/")

function Upload-FtpFolder {
    param(
        [string]$localPath,
        [string]$remotePath
    )

    Get-ChildItem -Path $localPath | ForEach-Object {
        $remoteFile = "$remotePath/$($_.Name)"

        if ($_.PSIsContainer) {
            # Créer le dossier distant
            $dirUri = New-Object System.Uri("ftp://$ftpHost$remoteFile")
            try {
                $ftp = [System.Net.FtpWebRequest]::Create($dirUri)
                $ftp.Credentials = $cred
                $ftp.Method = [System.Net.WebRequestMethods+Ftp]::MakeDirectory
                $ftp.GetResponse() | Out-Null
            } catch {
                # Le dossier existe probablement déjà
            }
            # Uploader récursivement
            Upload-FtpFolder -localPath $_.FullName -remotePath $remoteFile
        } else {
            # Uploader le fichier
            $fileUri = New-Object System.Uri("ftp://$ftpHost$remoteFile")
            Write-Host "  ↑ $($_.Name)" -ForegroundColor Gray

            $ftp = [System.Net.FtpWebRequest]::Create($fileUri)
            $ftp.Credentials = $cred
            $ftp.Method = [System.Net.WebRequestMethods+Ftp]::UploadFile
            $ftp.UseBinary = $true

            $fileStream = [System.IO.File]::OpenRead($_.FullName)
            $ftp.ContentLength = $fileStream.Length
            $ftpStream = $ftp.GetRequestStream()
            $fileStream.CopyTo($ftpStream)
            $ftpStream.Close()
            $fileStream.Close()

            $ftp.GetResponse() | Out-Null
        }
    }
}

try {
    Upload-FtpFolder -localPath $distPath -remotePath $ftpRemotePath
    Write-Host "`n✅ Déploiement réussi!" -ForegroundColor Green
} catch {
    Write-Host "`n❌ Erreur FTP: $_" -ForegroundColor Red
    exit 1
}
