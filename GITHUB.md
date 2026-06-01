# 🚀 Workflow GitHub - v13 Portfolio

## 📋 Structure des Branches

```
main ──────────────────────────── Production (déployée)
  │
  └─ develop ────────────────────── Staging/Intégration
      │
      ├─ feature/nom-feature ─── Nouvelles fonctionnalités
      ├─ bugfix/nom-bug ─────── Corrections de bugs
      └─ hotfix/nom-hotfix ──── Corrections urgentes
```

## 🔄 Workflow de Développement

### 1️⃣ Démarrer une fonctionnalité

```powershell
# Synchroniser avec le serveur
git fetch origin
git checkout develop
git pull origin develop

# Créer une branche de développement
git checkout -b feature/description-courte
```

### 2️⃣ Développer localement

```powershell
# Serveur de développement
/run portfolio

# Committer les changements
git add .
git commit -m "feat: description brève des changements"
```

### 3️⃣ Pousser et créer une Pull Request

```powershell
# Pousser la branche
git push -u origin feature/description-courte

# ➜ Créer une PR sur GitHub (develop ← feature/...)
```

### 4️⃣ Fusionner dans develop

Une fois approuvée:
```powershell
# Sur GitHub: Squash and merge OU Merge commit selon la taille
```

### 5️⃣ Déployer en production (main)

Lorsque develop est stable:
```powershell
# Sur GitHub: Créer une Release PR (main ← develop)
# ➜ Merge via Merge commit
# ➜ Créer un tag v1.0.0
```

## 💬 Conventions de Commits

```
feat:     Nouvelle fonctionnalité (visible dans CHANGELOG)
fix:      Correction de bug (visible dans CHANGELOG)
refactor: Refonte du code (interne)
style:    Formatage, espaces, virgules (interne)
docs:     Documentation uniquement
test:     Tests uniquement
chore:    Dépendances, config, build (interne)
```

**Exemples valides:**
- ✅ `feat: ajouter section portfolio animée`
- ✅ `fix: corriger responsive design mobile`
- ✅ `refactor: nettoyer CSS global-style.css`
- ❌ `update stuff` (trop vague)

## 🔗 Configuration GitHub

### 1. Initialiser le repo distant

```powershell
git remote add origin https://github.com/votre-utilisateur/portfolio.git
git branch -M main
git push -u origin main
```

### 2. Protéger les branches

**Settings → Branches → Add rule:**

**Pour `main`:**
- ✅ Require pull request reviews before merging (1 reviewer)
- ✅ Require status checks to pass
- ✅ Dismiss stale pull request approvals
- ✅ Include administrators

**Pour `develop`:**
- ✅ Require pull request reviews (optionnel)
- ⚠️ Moins restrictif que main

### 3. Actions / Workflows (optionnel)

Créer `.github/workflows/build.yml` pour valider les builds:

```yaml
name: Build Check
on: [pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run build script
        run: ./scripts/build.ps1 # Adapter selon votre setup
```

## 📊 Commandes Utiles

```powershell
# Voir l'état
git status
git log --oneline --graph --all

# Synchroniser
git fetch origin
git pull origin develop

# Nettoyage local
git branch -d feature/old-feature          # Supprimer localement
git push origin --delete feature/old-feature  # Supprimer sur GitHub

# Cherry-pick d'un commit
git cherry-pick <commit-hash>

# Rebase propre
git rebase -i HEAD~3  # Rebase des 3 derniers commits
git push --force-with-lease
```

## 🚨 Bonnes Pratiques

✅ **À faire:**
- Créer des branches courtes et ciblées
- Faire des commits logiques et petits
- Écrire des messages de commit clairs
- Pousser régulièrement (sauvegarde distante)
- Créer des PRs pour la revue

❌ **À éviter:**
- Pusher directement sur `main` ou `develop`
- Fusionner sans review
- Commits énormes avec 50 fichiers
- Force push sur des branches partagées
- Laisser des branches mortes

## 📱 Mobile/Local Setup

```powershell
# Clone initial
git clone https://github.com/votre-utilisateur/portfolio.git
cd portfolio
git checkout develop

# Démarrage local
/run portfolio
```

---

**Questions?** Consultez [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
