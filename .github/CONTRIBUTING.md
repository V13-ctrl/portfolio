# 🤝 Guide de Contribution

Merci de vouloir contribuer au portfolio v13! 

## 🚀 Démarrage rapide

1. **Fork** le projet (si externe)
2. **Clone** le repo: `git clone https://github.com/v13-infographie/portfolio.git`
3. **Créez une branche**: `git checkout -b feature/votre-idee`
4. **Codez** vos changements
5. **Committez**: `git commit -m "feat: description claire"`
6. **Pushez**: `git push origin feature/votre-idee`
7. **Créez une PR** sur GitHub

## 📋 Avant de committer

```powershell
# Vérifiez que le serveur de dev fonctionne
/run portfolio

# Testez dans votre navigateur
# - Desktop (1920x1080)
# - Tablet (768x1024)
# - Mobile (375x812)
```

## ✍️ Conventions

### Messages de commit
Utilisez le format conventionnel:
```
type(scope): subject

body (optional)
footer (optional)
```

**Types valides:**
- `feat` - Nouvelle fonctionnalité
- `fix` - Correction de bug
- `docs` - Documentation
- `style` - Formatage CSS/HTML
- `refactor` - Refonte du code
- `perf` - Optimisation de performance
- `test` - Tests
- `chore` - Build, dépendances

**Exemples:**
```
feat(portfolio): ajouter section expérience
fix(responsive): corriger breakpoint mobile 375px
docs(README): ajouter instructions de setup
style(css): normaliser indentation
```

### Branches
```
feature/description-courte     # Nouvelles fonctionnalités
bugfix/nom-du-bug             # Corrections
hotfix/nom-du-bug             # Urgences production
docs/sujet                     # Documentation
refactor/zone-du-code         # Refactoring
```

## 🎨 Style de code

- **HTML**: Indentation 2 espaces, attributs maintenables
- **CSS**: Classes BEM pour composants, pas d'inline styles
- **JavaScript**: Vanilla JS, noms de variables explicites

```html
<!-- ✅ BON -->
<button class="btn btn--primary" data-action="submit">
  Envoyer
</button>

<!-- ❌ MAUVAIS -->
<button onclick="send()" style="color:blue;">
  click
</button>
```

## 📱 Responsive Design

Testez sur tous les breakpoints:
- **Mobile**: 320px, 375px, 425px
- **Tablet**: 768px, 1024px
- **Desktop**: 1280px, 1920px

```css
/* Mobile-first approach */
.container {
  width: 100%;
}

@media (min-width: 768px) {
  .container {
    width: 750px;
  }
}
```

## 🔐 Sécurité

❌ **Ne jamais committer:**
- Mots de passe, tokens API
- Credentials FTP (`ftp-config.ps1`)
- Fichiers `.env` ou config locale
- Infos personnelles

✅ **Faire:**
- Utilisez `.gitignore` pour les fichiers sensibles
- Utilisez des variables d'environnement
- Signalez les vulnérabilités en privé

## 🐛 Signaler un bug

Utilisez le template GitHub [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md)

Fournissez:
- Description claire du problème
- Étapes pour reproduire
- Navigateur/OS affecté
- Screenshots si applicable

## ✨ Demander une fonctionnalité

Utilisez le template [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md)

Expliquez:
- Quel problème ça résout?
- Comment l'utilisateur bénéficie?
- Estimation de l'effort

## 👀 Code Review

Les PRs sont reviewées pour:
- ✅ Code fonctionnel et testé
- ✅ Conventions respectées
- ✅ Pas de données sensibles
- ✅ Performance acceptable
- ✅ Responsive design confirmé

**Commentaires constructifs = signes d'une bonne review!**

## 📚 Ressources

- [Voir GITHUB.md](../GITHUB.md) - Workflow branching
- [Voir CLAUDE.md](../CLAUDE.md) - Setup du projet
- [Conventional Commits](https://www.conventionalcommits.org/)

## ❓ Questions?

Ouvrez une [Discussion](https://github.com/v13-infographie/portfolio/discussions) ou une [Issue](https://github.com/v13-infographie/portfolio/issues)

---

**Merci pour votre contribution!** 🎉
