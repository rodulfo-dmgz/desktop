/**
 * CSV MASTERCLASS — shared.js
 * Composants partagés : nav, footer, thème, scroll reveal
 */

// ── Navigation HTML (injecté dans chaque page) ──
function getNavHTML(activePage, pathPrefix = '') {
  const pages = [
    { id: 'cours', label: 'Le Cours', icon: 'book-open', href: `${pathPrefix}pages/cours.html` },
    { id: 'histoire', label: 'Histoire', icon: 'history', href: `${pathPrefix}pages/histoire.html` },
    { id: 'outil', label: 'Outil Interactif', icon: 'microscope', href: `${pathPrefix}pages/outil.html` },
    { id: 'apps', label: 'Applications', icon: 'puzzle', href: `${pathPrefix}pages/apps.html` },
    { id: 'exemples', label: 'Exemples', icon: 'flask-conical', href: `${pathPrefix}pages/exemples.html` },
  ];

  const linksHTML = pages.map(p => `
    <a href="${p.href}" class="topnav__link${activePage === p.id ? ' active' : ''}">
      <i data-lucide="${p.icon}"></i> ${p.label}
    </a>
  `).join('');

  const mobileLinksHTML = pages.map(p => `
    <a href="${p.href}" class="mobile-menu__link">
      <i data-lucide="${p.icon}"></i> ${p.label}
    </a>
  `).join('');

  return `
    <nav class="topnav">
      <div class="topnav__inner">
        <a href="${pathPrefix}index.html" class="topnav__brand">
          <img src="${pathPrefix}assets/images/logo.svg" alt="CSV Masterclass">
        </a>
        <div class="topnav__links">${linksHTML}</div>
        <div class="topnav__actions">
          <button class="btn btn--ghost btn--icon" id="themeToggle" aria-label="Changer le thème">
            <i data-lucide="moon"></i>
          </button>
        </div>
        <button class="topnav__hamburger btn btn--ghost btn--icon" id="menuToggle" aria-label="Menu">
          <i data-lucide="menu"></i>
        </button>
      </div>
    </nav>
    <div class="mobile-menu" id="mobileMenu">
      <div class="mobile-menu__header">
        <a href="${pathPrefix}index.html" class="topnav__brand">
          <img src="${pathPrefix}assets/images/logo.svg" alt="CSV Masterclass">
        </a>
        <button class="btn btn--ghost btn--icon" id="menuClose" aria-label="Fermer">
          <i data-lucide="x"></i>
        </button>
      </div>
      <div class="mobile-menu__links">${mobileLinksHTML}</div>
    </div>
  `;
}

// ── Footer HTML ──
function getFooterHTML() {
  return `
    <footer class="footer">
      <div class="footer__inner">
        <p><strong>CSV Masterclass</strong> — Ressource pédagogique créée par <a href="https://rodulfo-dmgz.github.io" target="_blank">RD Formation</a></p>
        <p>Formation professionnelle &middot; Montpellier &middot; 2026</p>
      </div>
    </footer>
  `;
}

// ── Inject nav + footer ──
function initShared(activePage, pathPrefix = '') {
  // Nav
  const navTarget = document.getElementById('nav-container');
  if (navTarget) navTarget.innerHTML = getNavHTML(activePage, pathPrefix);

  // Footer
  const footerTarget = document.getElementById('footer-container');
  if (footerTarget) footerTarget.innerHTML = getFooterHTML();

  // Theme
  initThemeToggle();

  // Mobile menu
  initMobileMenu();

  // Scroll reveal
  initScrollReveal();

  // Lucide
  if (window.lucide) lucide.createIcons();
}

// ── Theme Toggle ──
function initThemeToggle() {
  const saved = localStorage.getItem('csv-masterclass-theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#themeToggle');
    if (!btn) return;
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('csv-masterclass-theme', isDark ? 'dark' : 'light');
    const icon = btn.querySelector('[data-lucide]');
    if (icon) {
      icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      if (window.lucide) lucide.createIcons();
    }
  });
}

// ── Mobile Menu ──
function initMobileMenu() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('#menuToggle')) {
      document.getElementById('mobileMenu')?.classList.add('open');
    }
    if (e.target.closest('#menuClose')) {
      document.getElementById('mobileMenu')?.classList.remove('open');
    }
  });
}

// ── Scroll Reveal ──
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

// ── Utilitaires ──
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' octets';
  return (bytes / 1024).toFixed(1) + ' Ko';
}

function colorizeCSV(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const sep = line.includes(';') ? ';' : ',';
    const parts = line.split(sep);
    if (i === 0) {
      return parts.map(p => `<span class="code-header">${escapeHtml(p)}</span>`).join(`<span class="code-sep">${sep}</span>`);
    }
    return parts.map(p => `<span class="code-string">${escapeHtml(p)}</span>`).join(`<span class="code-sep">${sep}</span>`);
  }).join('\n');
}