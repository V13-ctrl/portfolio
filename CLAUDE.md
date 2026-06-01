# Portfolio v13 - Environnement de Travail

## 📁 Structure du Projet

```
www/              → Développement (fichiers source)
dist/             → Production (prêt pour FTP - auto-généré)
scripts/          → Automatisation (build, déploiement)
images/           → Assets (images, SVG, backgrounds)
animation/        → Animations HTML
.github/          → Templates PRs, issues, workflows
.claude/          → Configuration Claude Code
```

## 🚀 Workflow de Développement

### 1️⃣ Créer une branche de développement
```powershell
git checkout develop
git pull origin develop
git checkout -b feature/description-courte
```

### 2️⃣ Développer en local
```powershell
/run portfolio    # Lance serveur à http://localhost:8080 (depuis www/)
```

### 3️⃣ Compiler (optionnel - auto via GitHub Actions)
```powershell
# Compile www/ → dist/ (minify, optimize)
.\build.ps1       # Une seule fois
.\build.ps1 -Watch  # Mode watch (recompile à chaque changement)
```

### 4️⃣ Committer & Pousser
```powershell
git add .
git commit -m "feat: description claire des changements"
git push -u origin feature/description-courte

# ➜ Créer une PR sur GitHub (develop ← feature/...)
# ➜ GitHub Actions compile automatiquement
```

### 5️⃣ Fusionner dans develop
Une fois approuvée sur GitHub: Squash and merge

### 6️⃣ Merger vers production
```powershell
git checkout main
git pull origin main
git merge --no-ff develop
# ➜ GitHub Actions compile automatiquement
git push origin main
```

### 7️⃣ Mettre en ligne
```powershell
.\scripts\deploy.ps1   # Upload dist/ via FTP
```

## 🔐 Configuration FTP

1. Copier `scripts/ftp-config.example.ps1` → `scripts/ftp-config.ps1`
2. Remplir les identifiants (🚨 Jamais committer ce fichier):
   - Hôte FTP
   - Utilisateur/Mot de passe
   - Chemin distant

## 🐙 GitHub Setup

Voir **[GITHUB.md](GITHUB.md)** pour:
- ✅ Structure des branches (main, develop, feature/...)
- ✅ Conventions de commits
- ✅ Workflow complet
- ✅ Protections de branches

Voir **[CONTRIBUTING.md](.github/CONTRIBUTING.md)** pour:
- ✅ Guide de contribution
- ✅ Standards de code
- ✅ Responsive design
- ✅ Sécurité

## 📝 Dossiers clés

| Dossier | Contenu |
|---------|---------|
| `www/` | **Développement** - HTML, CSS, JS |
| `www/css/` | Feuilles de style |
| `www/js/` | Scripts JavaScript |
| `images/` | Photos, backgrounds, SVG |
| `animation/` | Animations et démos HTML |
| `dist/` | ⚠️ **AUTO-GÉNÉRÉ** - Ne pas modifier |
| `.github/` | Templates PRs, issues, workflows |
| `scripts/` | Automation build/deploy |

## ✨ Notes importantes

- ✅ Développez dans `www/`, testez avec `/run portfolio`
- ✅ Committez régulièrement avec messages clairs
- ✅ Créez des PRs pour la review avant de merger
- ✅ Le fichier `dist/` est auto-généré par `build.ps1`
- ✅ FTP config (`ftp-config.ps1`) est dans `.gitignore`
- ❌ Ne modifiez jamais `dist/` directement
- ❌ Ne committez jamais les credentials ou tokens

## 🔗 Ressources

- **[GITHUB.md](GITHUB.md)** - Workflow branching & GitHub
- **[CONTRIBUTING.md](.github/CONTRIBUTING.md)** - Guide de contribution
- **[SECURITE.md](SECURITE.md)** - Sécurité du site
- **[README.md](README.md)** - Vue d'ensemble du projet
