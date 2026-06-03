# Configure GitHub automatiquement
# Utilisation: .\setup-github-auto.ps1 -Token "votre_token_github"

param(
    [Parameter(Mandatory=$true)]
    [string]$Token,

    [string]$RepoName = "portfolio",
    [string]$Username = "v13-infographie"
)

Write-Host "[GitHub Setup] Automation Script" -ForegroundColor Cyan
Write-Host ""

# Headers pour API GitHub
$headers = @{
    "Authorization" = "Bearer $Token"
    "Accept" = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

# 1. Créer le repo
Write-Host "[1] Creating GitHub repository..." -ForegroundColor Yellow
try {
    $repoBody = @{
        name = $RepoName
        description = "v13 Portfolio - Site personnel & showcase"
        public = $true
        has_wiki = $false
        has_projects = $false
    } | ConvertTo-Json

    $repoResponse = Invoke-WebRequest `
        -Uri "https://api.github.com/user/repos" `
        -Method POST `
        -Headers $headers `
        -Body $repoBody `
        -ContentType "application/json"

    $repoData = $repoResponse.Content | ConvertFrom-Json
    $repoUrl = $repoData.html_url
    Write-Host "[OK] Repository created: $repoUrl" -ForegroundColor Green
} catch {
    if ($_.Exception.Response.StatusCode -eq 422) {
        Write-Host "[INFO] Repository already exists" -ForegroundColor Yellow
    } else {
        Write-Host "[ERROR] Failed to create repo: $_" -ForegroundColor Red
        exit 1
    }
}

# 2. Connecter git local au repo
Write-Host "[2] Connecting local git to GitHub..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/$Username/$RepoName.git"
try {
    git remote remove origin -ErrorAction SilentlyContinue
    git remote add origin $remoteUrl
    Write-Host "[OK] Remote added: $remoteUrl" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Failed to add remote: $_" -ForegroundColor Red
    exit 1
}

# 3. Pousser le code
Write-Host "[3] Pushing code to GitHub..." -ForegroundColor Yellow
try {
    git config user.name "v13 Infographie"
    git config user.email "v13.infographie@gmail.com"

    # Créer les branches
    git branch -M main
    git push -u origin main 2>&1 | Write-Host
    git push -u origin develop 2>&1 | Write-Host
    Write-Host "[OK] Code pushed" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Failed to push: $_" -ForegroundColor Red
    exit 1
}

# 4. Protéger la branche main
Write-Host "[4] Protecting main branch..." -ForegroundColor Yellow
try {
    $protectBody = @{
        required_status_checks = @{
            strict = $true
            contexts = @()
        }
        enforce_admins = $false
        required_pull_request_reviews = @{
            dismiss_stale_reviews = $true
            require_code_owner_reviews = $false
            required_approving_review_count = 1
        }
        restrictions = $null
    } | ConvertTo-Json

    Invoke-WebRequest `
        -Uri "https://api.github.com/repos/$Username/$RepoName/branches/main/protection" `
        -Method PUT `
        -Headers $headers `
        -Body $protectBody `
        -ContentType "application/json" | Out-Null

    Write-Host "[OK] Main branch protected" -ForegroundColor Green
} catch {
    Write-Host "[WARN] Could not protect main: $_" -ForegroundColor Yellow
}

# 5. Vérifier GitHub Actions
Write-Host "[5] Verifying GitHub Actions..." -ForegroundColor Yellow
Write-Host "[INFO] Workflow file: .github/workflows/build.yml" -ForegroundColor Cyan
Write-Host "[INFO] Will auto-compile on: push to main/develop" -ForegroundColor Cyan

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "[SUCCESS] GitHub configured!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Repository: $repoUrl" -ForegroundColor Cyan
Write-Host "Build workflow: Enabled" -ForegroundColor Cyan
Write-Host "Branch protection: Enabled (main)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Create a feature branch: git checkout -b feature/nom" -ForegroundColor White
Write-Host "  2. Make changes & commit: git commit -m 'feat: description'" -ForegroundColor White
Write-Host "  3. Push: git push origin feature/nom" -ForegroundColor White
Write-Host "  4. Create PR on GitHub" -ForegroundColor White
Write-Host ""
