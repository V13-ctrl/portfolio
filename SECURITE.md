# 🔒 Sécurité - V13 Infographie

## État de sécurité actuel

### ✅ Appliqué
- ✓ `.htaccess` — Bloque fichiers sensibles (`.bash*`, `.ovhconfig`, etc.)
- ✓ Headers de sécurité — CSP, X-Frame-Options, HSTS, etc.
- ✓ Protection anti-hotlinking — Vos images ne peuvent être linkées ailleurs
- ✓ Compression GZIP — Réduit la bande passante
- ✓ Cache navigateur — Optimise les performances
- ✓ Prévention injections SQL — Bloque patterns dangereux dans les requêtes
- ✓ Module de sécurité JavaScript — Validation et sanitization

### ⚠️ À compléter

| Priorité | Faille | Action |
|----------|--------|--------|
| 🔴 CRITIQUE | Fichiers shell publics | FAIT: `.htaccess` bloques |
| 🟠 HAUTE | Scripts inline | Remplacer par `security.js` externe |
| 🟠 HAUTE | Pas de HTTPS | Activer SSL gratuit OVH |
| 🟡 MOYENNE | Email exposé | Obfusqué via `security.js` |
| 🟡 MOYENNE | Pas de WAF | OVH: Activer ModSecurity |

## Installation

### 1. Activer le `.htaccess`

Le fichier `.htaccess` est déjà uploadé dans `www/`. Vérifier qu'il fonctionne:

```bash
# Test: accéder à www/.bash_profile devrait retourner 403 Forbidden
# https://v13infographie.com/.bash_profile → 403 ✓
```

### 2. Charger le module de sécurité

Ajouter dans `www/index.html` AVANT les autres scripts:

```html
<script src="js/security.js" defer></script>
```

### 3. Activer HTTPS (essentiel)

**OVH: Aller à** → Hosting → Paramètres généraux → **SSL/TLS**

- ✓ Activer Let's Encrypt (gratuit)
- ✓ Force HTTPS automatique
- ✓ Renouvellement automatique

### 4. Configurer en OVH

**Hosting → Protection → ModSecurity**
- Cocher: ✓ Actif
- Niveau: Standard ou Paranoia

---

## En-têtes de sécurité appliqués

```
X-Content-Type-Options: nosniff
→ Empêche le MIME sniffing (XSS)

X-Frame-Options: SAMEORIGIN
→ Protège contre clickjacking

Strict-Transport-Security: max-age=31536000
→ Force HTTPS pendant 1 an

Content-Security-Policy: ...
→ Bloque scripts/ressources non autorisés

Referrer-Policy: strict-origin-when-cross-origin
→ Protège la vie privée

Permissions-Policy: geolocation=(), microphone=(), camera=()
→ Bloque l'accès à capteurs sensibles
```

---

## Fichiers bloqués par `.htaccess`

**Impossible d'accéder à:**
```
.bash_logout
.bash_profile
.bashrc
.ovhconfig
.git/
.env
.htaccess
.htpasswd
*.sql
*.bak
*.zip
node_modules/
vendor/
```

---

## Checklist après déploiement

- [ ] Tester `.htaccess` — `https://v13infographie.com/.bash_profile` = 403
- [ ] Activer HTTPS — OVH → SSL/TLS
- [ ] Vérifier headers — `curl -I https://v13infographie.com/`
- [ ] Tester CSP — Console navigateur (pas d'erreurs CSP)
- [ ] Valider certificat — https://www.ssllabs.com/ssltest/
- [ ] Activer ModSecurity — OVH → Protection

---

## Ressources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Mozilla Security Guidelines](https://infosec.mozilla.org/guidelines/web_security)
- [MDN: Security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [Headers de sécurité expliqués](https://securityheaders.com/)

---

## Support OVH

- **Hosting 24/7** — support@ovh.net
- **Docs SSL** — https://docs.ovh.com/fr/hosting/ssl/
- **ModSecurity** — https://docs.ovh.com/fr/hosting/modsecurity/

---

**Dernière mise à jour**: 2026-06-01  
**Prochaines vérifications**: Mensuelle
