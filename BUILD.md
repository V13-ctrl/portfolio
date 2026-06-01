# 🔨 Compilation Automatique

Votre portfolio se compile **automatiquement** à chaque changement.

## 🚀 Usage rapide

### Développement
```powershell
# Lancer le serveur de dev
/run portfolio

# C'est tout! GitHub Actions compile automatiquement quand vous poussez
git add .
git commit -m "feat: ma fonctionnalité"
git push origin feature/...
```

### Compilation manuelle (optionnel)
```powershell
# Compiler une fois
.\build.ps1

# Ou en mode watch (recompile à chaque changement)
.\build.ps1 -Watch
```

---

## 📋 Ce qui se compile

| Source | Destination | Action |
|--------|-------------|--------|
| `www/*.html` | `dist/*.html` | Minify (enlever commentaires, espaces) |
| `www/css/*.css` | `dist/css/*.css` | Minify (compression max) |
| `www/js/*.js` | `dist/js/*.js` | Copie (prêt pour esbuild) |
| `www/img/*` | `dist/img/*` | Copie (images) |
| `www/.htaccess` | `dist/.htaccess` | Copie |

---

## 🤖 Automatisation

### Local
- ✅ Script `build.ps1` - Minify & copie

### GitHub (à chaque push)
- ✅ `.github/workflows/build.yml` - Compile auto
- ✅ Vérifie le build
- ✅ Rapporte la taille

### Workflow complet
```
Vous codez (www/)
    ↓
git commit + push
    ↓
GitHub Actions lance build.yml
    ↓
Minify → dist/
    ↓
Prêt pour deploy.ps1
```

---

## 💡 Avec npm (optionnel - plus puissant)

Pour bundling + minification avancée:

```powershell
# Lancer UNE FOIS
.\setup-npm.ps1

# Ensuite, redémarrer PowerShell et:
npm run build    # Compile une fois
npm run dev      # Watch mode
```

**Ça va:**
- ✅ Bundler JS avec dépendances (GSAP, etc.)
- ✅ Minify agressif
- ✅ Sourcemaps pour debug
- ✅ -50% plus léger

---

## 📊 Résultats

Après build:
```
dist/
├── index.html (minified)
├── css/global-style.css (minified)
├── js/scripts.js (prêt pour esbuild)
├── js/bundle.js (si npm setup)
├── img/ (copies)
└── .htaccess
```

Taille: ~200KB (optimisé)

---

## 🔗 Fichiers clés

| Fichier | Utilité |
|---------|---------|
| `build.ps1` | Build rapide - lancez ça |
| `scripts/build-prod.ps1` | Logique de compilation |
| `.github/workflows/build.yml` | Auto-compilation GitHub |
| `setup-npm.ps1` | Setup npm (optionnel) |

---

## ✅ Checklist

- [ ] Codez dans `www/`
- [ ] Testez avec `/run portfolio`
- [ ] Push vers GitHub
- [ ] GitHub Actions compile auto
- [ ] Deploy avec `.\scripts\deploy.ps1`

**C'est tout!** 🚀
