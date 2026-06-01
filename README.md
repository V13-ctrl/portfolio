# Portfolio v13 - Environnement de Production

## 🎯 Objectif

Organiser le développement et la mise en ligne avec FTP.

## ⚡ Quick Start

### 1️⃣ Organiser les fichiers (première fois seulement)
```powershell
.\scripts\migrate.ps1    # Copie les fichiers existants dans src/
```

### 2️⃣ Développer localement
```powershell
/run portfolio           # Lance http://localhost:8080
```

### 3️⃣ Préparer la production
```powershell
.\scripts\build.ps1      # Prépare dist/ pour l'upload
```

### 4️⃣ Mettre en ligne via FTP
```powershell
cp scripts/ftp-config.example.ps1 scripts/ftp-config.ps1
# Éditer ftp-config.ps1 avec vos identifiants
.\scripts\deploy.ps1     # Upload vers le serveur
```

## 📂 Structure

| Dossier | Rôle |
|---------|------|
| `src/` | **Développement** — fichiers source (HTML, CSS, JS) |
| `dist/` | **Production** — auto-généré, prêt pour FTP |
| `scripts/` | Scripts d'automatisation (build, déploiement) |
| `.claude/` | Configuration Claude Code |

## 🔒 Sécurité

- ⚠️ **Ne jamais commiter** `scripts/ftp-config.ps1` (credentials)
- `dist/` est auto-généré: pas d'édition manuelle
- `.gitignore` protège les fichiers sensibles

## 📖 Détails

Voir [CLAUDE.md](CLAUDE.md) pour la documentation complète.
