(function () {
  const links = document.querySelectorAll('a[href^="mailto:"]');
  links.forEach(link => {
    const email = link.getAttribute('href').replace('mailto:', '');
    link.textContent = email
      .split('')
      .map(c => `&#${c.charCodeAt(0)};`)
      .join('');
  });
})();

const SecurityConfig = {
  validConsent: ['accepted', 'rejected'],

  storageKeys: {
    consent: 'v13-cookie-consent',
    theme: 'v13-theme'
  },

  setConsent(value) {
    if (!this.validConsent.includes(value)) {
      console.warn('Consentement invalide:', value);
      return false;
    }

    try {
      localStorage.setItem(this.storageKeys.consent, value);
      return true;
    } catch (e) {
      console.error('Erreur localStorage:', e);
      return false;
    }
  },

  getConsent() {
    const consent = localStorage.getItem(this.storageKeys.consent);
    return this.validConsent.includes(consent) ? consent : null;
  },

  isSafeUrl(url) {
    try {
      const parsed = new URL(url, window.location.origin);
      // Autoriser seulement https et le même domaine pour les scripts
      return parsed.protocol === 'https:' || parsed.origin === window.location.origin;
    } catch {
      return false;
    }
  }
};

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}

function createSafeElement(tag, text, className = '') {
  const el = document.createElement(tag);
  el.textContent = text; // textContent est XSS-safe
  if (className) el.className = className;
  return el;
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;

  const href = link.getAttribute('href');

  // Bloquer les URLs javascript:// et data://
  if (href.startsWith('javascript:') || href.startsWith('data:')) {
    e.preventDefault();
    console.warn('Tentative de navigation dangereuse bloquée:', href);
    return;
  }

  // Valider les URLs externes
  if (href.startsWith('http') && !SecurityConfig.isSafeUrl(href)) {
    link.setAttribute('rel', 'noopener noreferrer');
  }
}, true);

function addCSRFToken() {
  const forms = document.querySelectorAll('form[method="POST"]');
  forms.forEach(form => {
    if (form.querySelector('input[name="_csrf"]')) return;

    const token = document.createElement('input');
    token.type = 'hidden';
    token.name = '_csrf';
    token.value = getCsrfToken();
    form.appendChild(token);
  });
}

function getCsrfToken() {
  // En production, ce token devrait venir du serveur
  let token = sessionStorage.getItem('_csrf_token');
  if (!token) {
    token = generateRandomToken(32);
    sessionStorage.setItem('_csrf_token', token);
  }
  return token;
}

function generateRandomToken(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < length; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

// Appeler au chargement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addCSRFToken);
} else {
  addCSRFToken();
}

const SecurityMonitor = {
  warnings: [],

  logWarning(type, details) {
    this.warnings.push({
      timestamp: new Date().toISOString(),
      type,
      details,
      userAgent: navigator.userAgent
    });

    // Limiter la taille en mémoire
    if (this.warnings.length > 50) {
      this.warnings.shift();
    }
  },

  sendWarnings() {
    if (this.warnings.length === 0) return;
    console.log('Warnings enregistrés:', this.warnings);
  }
};

// Envoyer les logs toutes les 5 minutes
setInterval(() => SecurityMonitor.sendWarnings(), 5 * 60 * 1000);

// Exporter pour utilisation
window.Security = {
  escapeHtml,
  createSafeElement,
  config: SecurityConfig,
  monitor: SecurityMonitor
};
