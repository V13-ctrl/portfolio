# 🚀 Configuration GitHub - Setup Rapide

Votre repo local est prêt! Voici comment le connecter à GitHub.

## 📋 Prérequis

- ✅ Compte GitHub: https://github.com
- ✅ Git installé sur votre machine
- ✅ Terminal PowerShell ou Git Bash

## 🔗 Étapes de Configuration

### 1️⃣ Créer un nouveau repo sur GitHub

1. Allez à https://github.com/new
2. **Repository name**: `portfolio` (ou votre choix)
3. **Description**: `v13 Portfolio - Site personnel & showcase`
4. ⭕ **Public** (pour montrer votre travail) ou 🔒 **Private** (selon votre préférence)
5. ❌ **NE PAS initialiser** avec README, .gitignore, ou licence (vous en avez déjà)
6. Cliquez **"Create repository"**

### 2️⃣ Connecter votre repo local

Après la création, GitHub vous donne les commandes. Executez dans PowerShell:

```powershell
cd "C:\Users\ASUS\OneDrive\Desktop\CV26\Portfolio"

# Ajouter l'origin distant
git remote add origin https://github.com/VOTRE_USERNAME/portfolio.git

# Renommer la branche master → main
git branch -M main

# Pousser le code
git push -u origin main
git push -u origin develop
```

**Remplacez `VOTRE_USERNAME`** par votre nom d'utilisateur GitHub.

### 3️⃣ Vérifier la connexion

```powershell
git remote -v
```

Vous devez voir:
```
origin  https://github.com/VOTRE_USERNAME/portfolio.git (fetch)
origin  https://github.com/VOTRE_USERNAME/portfolio.git (push)
```

## 🛡️ Protéger les branches (Recommandé)

Sur GitHub, allez à:
**Settings → Branches → Add rule**

### Pour `main` (production):
- ✅ Require pull request reviews before merging (1 reviewer)
- ✅ Require branches to be up to date before merging
- ✅ Require status checks to pass before merging
- ✅ Dismiss stale pull request approvals

### Pour `develop` (staging):
- ✅ Require pull request reviews (optionnel)
- ❌ Moins restrictif que main

## 📝 Workflow quotidien

### Démarrer une fonctionnalité

```powershell
# Synchroniser
git checkout develop
git pull origin develop

# Créer une branche
git checkout -b feature/ma-fonctionnalite

# Développer...
/run portfolio
```

### Sauvegarder votre travail

```powershell
# Committer régulièrement
git add .
git commit -m "feat: description de votre changement"

# Pousser vers GitHub (sauvegarde)
git push origin feature/ma-fonctionnalite
```

### Créer une Pull Request

1. Allez à https://github.com/VOTRE_USERNAME/portfolio
2. Vous verrez un bouton **"Compare & pull request"**
3. Complétez la PR avec le template
4. Cliquez **"Create pull request"**

### Après approbation

1. Cliquez **"Squash and merge"** (ou Merge commit pour gros changements)
2. Confirmez la fusion
3. Supprimez la branche: **"Delete branch"**

## 🔑 Authentification GitHub

### Option 1: HTTPS (Facile)
```powershell
git push origin feature/ma-fonctionnalite
# GitHub vous demandera username + token (une seule fois)
```

Pour générer un token:
1. Settings → Developer settings → Personal access tokens
2. Générer un token avec scopes: `repo`
3. Copier-coller comme mot de passe

### Option 2: SSH (Sécurisé)
```powershell
ssh-keygen -t ed25519 -C "v13.infographie@gmail.com"
# Ajouter la clé publique sur GitHub → Settings → SSH Keys
```

## 📊 Commandes Utiles

```powershell
# Voir l'état
git status

# Voir les branches
git branch -a

# Voir l'historique
git log --oneline --graph --all

# Synchroniser (avant de coder)
git fetch origin
git pull origin develop

# Annuler dernier commit (local seulement)
git reset --soft HEAD~1

# Voir les changements
git diff
git diff --staged

# Nettoyer branches locales supprimées sur GitHub
git fetch --prune origin
```

## 🆘 Problèmes courants

### ❌ "fatal: could not read Username"
→ Utilisez un **Personal Access Token** au lieu du mot de passe
→ [Générer un token](https://github.com/settings/tokens)

### ❌ "Permission denied (publickey)"
→ Configurer SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### ❌ "Your branch is ahead of 'origin/develop'"
→ Poussez votre code: `git push origin develop`

### ❌ Les fichiers sensibles ont été committés
```powershell
# Supprimer du historique
git filter-branch --tree-filter 'rm -f scripts/ftp-config.ps1' HEAD
git push --force-with-lease
```

## ✅ Checklist finale

- [ ] Repo GitHub créé
- [ ] `origin` connecté localement
- [ ] Branches `main` et `develop` poussées
- [ ] Branches protégées configurées
- [ ] Token d'authentification généré
- [ ] Premier commit visible sur GitHub
- [ ] Prêt à coder! 🚀

## 📚 Ressources

- **[GITHUB.md](GITHUB.md)** - Workflow complet
- **[CONTRIBUTING.md](.github/CONTRIBUTING.md)** - Guide de contribution
- **[GitHub Docs](https://docs.github.com)** - Documentation officielle
- **[Git Cheat Sheet](https://github.githubassets.com/files/downloads/github-git-cheat-sheet.pdf)**

---

**Questions?** Consultez les ressources ci-dessus ou créez une [Issue](https://github.com/VOTRE_USERNAME/portfolio/issues)

**Prêt?** Commencez à coder! 💪
