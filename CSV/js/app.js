/**
 * CSV MASTERCLASS — app.js
 * ═══════════════════════════════════════════
 * Vanilla JS — Zéro framework
 * Lucide Icons — Zéro emoji
 */

// ─────────────────────────────────────────────
//  DONNÉES DU COURS (chapitres)
// ─────────────────────────────────────────────

const CHAPTERS = [
  {
    number: '01',
    title: "Qu'est-ce qu'un fichier CSV ?",
    content: `
      <p>CSV signifie <strong>Comma-Separated Values</strong> — « valeurs séparées par des virgules ». C'est un format de fichier texte qui stocke des données tabulaires (lignes et colonnes) sous forme de texte brut.</p>
      <p>Concrètement, un fichier CSV ressemble à ceci :</p>
      <div class="code-block"><code><span class="code-header">Nom</span><span class="code-sep">,</span><span class="code-header">Prénom</span><span class="code-sep">,</span><span class="code-header">Email</span>
<span class="code-string">Dupont</span><span class="code-sep">,</span><span class="code-string">Marie</span><span class="code-sep">,</span><span class="code-string">marie@email.fr</span>
<span class="code-string">Martin</span><span class="code-sep">,</span><span class="code-string">Pierre</span><span class="code-sep">,</span><span class="code-string">pierre@email.fr</span></code></div>
      <div class="info-box info-box--tip">
        <span class="info-box__icon"><i data-lucide="lightbulb"></i></span>
        <p class="info-box__text">Un fichier CSV peut être ouvert avec un simple <strong>Bloc-notes</strong> (Notepad). C'est du texte pur, pas un format binaire comme .xlsx ou .pdf.</p>
      </div>
    `
  },
  {
    number: '02',
    title: "À quoi sert un CSV ?",
    content: `
      <p>Le CSV est le <strong>couteau suisse des données</strong>. Il sert à :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Exporter/importer des données</strong> entre logiciels différents (Excel vers CRM, base de données vers tableur…)</li>
        <li><i data-lucide="arrow-right"></i><strong>Échanger des listes</strong> : contacts, produits, factures, salariés, notes…</li>
        <li><i data-lucide="arrow-right"></i><strong>Alimenter des applications</strong> : Google Agenda, Mailchimp, WordPress, logiciels RH…</li>
        <li><i data-lucide="arrow-right"></i><strong>Automatiser des traitements</strong> : scripts Python, macros VBA, ETL…</li>
        <li><i data-lucide="arrow-right"></i><strong>Archiver des données</strong> : format pérenne, lisible dans 50 ans sans logiciel spécial</li>
      </ul>
      <div class="info-box info-box--info">
        <span class="info-box__icon"><i data-lucide="globe"></i></span>
        <p class="info-box__text">Le CSV est le <strong>format universel</strong> de l'échange de données. Que vous soyez comptable, RH, développeur, commercial ou formateur — vous utiliserez le CSV.</p>
      </div>
    `
  },
  {
    number: '03',
    title: "Pourquoi choisir le CSV plutôt qu'un autre format ?",
    content: `
      <p>Comparons le CSV aux alternatives :</p>
      <table class="compare-table">
        <thead>
          <tr><th>Critère</th><th>CSV</th><th>Excel (.xlsx)</th><th>JSON</th><th>Base de données</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Lisibilité humaine</strong></td><td>Excellent</td><td>Binaire</td><td>Moyen</td><td>Non</td></tr>
          <tr><td><strong>Poids du fichier</strong></td><td>Très léger</td><td>Moyen</td><td>Moyen</td><td>Lourd</td></tr>
          <tr><td><strong>Compatibilité</strong></td><td>Universelle</td><td>Microsoft</td><td>Web / Dev</td><td>Spécifique</td></tr>
          <tr><td><strong>Mise en forme</strong></td><td>Aucune</td><td>Complète</td><td>Aucune</td><td>Aucune</td></tr>
          <tr><td><strong>Relations entre données</strong></td><td>Non</td><td>Limité</td><td>Imbrication</td><td>Complet</td></tr>
          <tr><td><strong>Logiciel requis</strong></td><td>Bloc-notes</td><td>Excel / Calc</td><td>Éditeur</td><td>SGBD</td></tr>
        </tbody>
      </table>
      <div class="info-box info-box--tip">
        <span class="info-box__icon"><i data-lucide="target"></i></span>
        <p class="info-box__text"><strong>Règle d'or :</strong> utilisez le CSV quand vous devez <strong>transférer des données tabulaires simples</strong> entre deux systèmes. Pour des données complexes ou hiérarchiques, préférez JSON ou une base de données.</p>
      </div>
    `
  },
  {
    number: '04',
    title: "Comment est fait un CSV ? (anatomie)",
    content: `
      <p>Un fichier CSV repose sur <strong>3 règles simples</strong> :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Chaque ligne</strong> = un enregistrement (une « fiche »)</li>
        <li><i data-lucide="arrow-right"></i><strong>Chaque valeur</strong> est séparée par un délimiteur (virgule, point-virgule, tabulation…)</li>
        <li><i data-lucide="arrow-right"></i><strong>La première ligne</strong> contient généralement les en-têtes (noms des colonnes)</li>
      </ul>
      <div class="code-block"><code><span class="code-comment">-- Ligne 1 : EN-TÊTE (noms des colonnes)</span>
<span class="code-header">id</span><span class="code-sep">;</span><span class="code-header">nom</span><span class="code-sep">;</span><span class="code-header">prix</span><span class="code-sep">;</span><span class="code-header">stock</span>
<span class="code-comment">-- Ligne 2+ : DONNÉES</span>
<span class="code-string">1</span><span class="code-sep">;</span><span class="code-string">Clavier USB</span><span class="code-sep">;</span><span class="code-string">29.99</span><span class="code-sep">;</span><span class="code-string">150</span>
<span class="code-string">2</span><span class="code-sep">;</span><span class="code-string">Souris sans fil</span><span class="code-sep">;</span><span class="code-string">19.50</span><span class="code-sep">;</span><span class="code-string">340</span>
<span class="code-string">3</span><span class="code-sep">;</span><span class="code-string">"Écran 27"" IPS"</span><span class="code-sep">;</span><span class="code-string">299.00</span><span class="code-sep">;</span><span class="code-string">42</span></code></div>
      <div class="info-box info-box--warning">
        <span class="info-box__icon"><i data-lucide="alert-triangle"></i></span>
        <p class="info-box__text"><strong>Les guillemets</strong> servent à encadrer les valeurs qui contiennent le séparateur ou des retours à la ligne. Un guillemet dans la valeur est doublé : <code>""</code></p>
      </div>
    `
  },
  {
    number: '05',
    title: "Comment créer un CSV ?",
    content: `
      <p>Plusieurs méthodes :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Avec un éditeur de texte</strong> (Bloc-notes, VS Code, Sublime Text) — tapez directement les valeurs séparées par des virgules ou points-virgules</li>
        <li><i data-lucide="arrow-right"></i><strong>Avec un tableur</strong> (Excel, LibreOffice Calc, Google Sheets) — créez votre tableau puis « Enregistrer sous &rarr; CSV »</li>
        <li><i data-lucide="arrow-right"></i><strong>Par export d'un logiciel</strong> — la plupart des applications métier proposent un export CSV</li>
        <li><i data-lucide="arrow-right"></i><strong>Par programmation</strong> — Python, JavaScript, VBA, PHP…</li>
      </ul>
      <div class="code-block"><code><span class="code-comment">-- Méthode 1 : dans le Bloc-notes, tapez :</span>
<span class="code-header">Nom</span><span class="code-sep">;</span><span class="code-header">Prénom</span><span class="code-sep">;</span><span class="code-header">Ville</span>
<span class="code-string">Dupont</span><span class="code-sep">;</span><span class="code-string">Marie</span><span class="code-sep">;</span><span class="code-string">Montpellier</span>
<span class="code-string">Martin</span><span class="code-sep">;</span><span class="code-string">Pierre</span><span class="code-sep">;</span><span class="code-string">Lyon</span>

<span class="code-comment">-- Sauvegardez avec l'extension .csv</span></code></div>
      <div class="info-box info-box--tip">
        <span class="info-box__icon"><i data-lucide="lightbulb"></i></span>
        <p class="info-box__text"><strong>Astuce Excel :</strong> quand vous ouvrez un CSV dans Excel et que les colonnes ne se séparent pas, utilisez <strong>Données &rarr; Convertir</strong> et choisissez le bon séparateur.</p>
      </div>
    `
  },
  {
    number: '06',
    title: "Les particularités et pièges du CSV",
    content: `
      <p>Le CSV semble simple, mais cache des subtilités :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Encodage :</strong> un fichier peut être en UTF-8, ANSI, Latin-1… Les accents peuvent apparaître « cassés » si l'encodage est incorrect</li>
        <li><i data-lucide="arrow-right"></i><strong>Séparateur variable :</strong> aux USA c'est la virgule <code>,</code>, en France souvent le point-virgule <code>;</code>, et certains fichiers utilisent la tabulation</li>
        <li><i data-lucide="arrow-right"></i><strong>Pas de typage :</strong> toutes les valeurs sont du texte. Un « 42 » est stocké comme texte, c'est le logiciel qui interprète</li>
        <li><i data-lucide="arrow-right"></i><strong>Pas de mise en forme :</strong> pas de couleur, pas de gras, pas de formule. Données brutes uniquement</li>
        <li><i data-lucide="arrow-right"></i><strong>Guillemets :</strong> indispensables quand une valeur contient le séparateur ou un retour à la ligne</li>
        <li><i data-lucide="arrow-right"></i><strong>Lignes vides :</strong> attention en fin de fichier — elles créent des enregistrements fantômes</li>
      </ul>
      <div class="info-box info-box--warning">
        <span class="info-box__icon"><i data-lucide="alert-triangle"></i></span>
        <p class="info-box__text"><strong>Piège classique :</strong> vous ouvrez un CSV avec Excel, il transforme les codes postaux « 01000 » en « 1000 ». Pour éviter cela, importez le CSV via <strong>Données &rarr; Importer</strong> et forcez le type « Texte » sur les colonnes concernées.</p>
      </div>
    `
  },
  {
    number: '07',
    title: "Un fichier CSV est-il une base de données ?",
    content: `
      <p><strong>Non.</strong> Un fichier CSV n'est <strong>pas</strong> une base de données, même s'il en a l'apparence :</p>
      <table class="compare-table">
        <thead>
          <tr><th>Fonctionnalité</th><th>CSV</th><th>Base de données (SQL)</th></tr>
        </thead>
        <tbody>
          <tr><td>Relations entre tables</td><td>Non</td><td>Oui (clés étrangères)</td></tr>
          <tr><td>Requêtes complexes</td><td>Non</td><td>Oui (SQL)</td></tr>
          <tr><td>Accès concurrent</td><td>Non</td><td>Oui (multi-utilisateurs)</td></tr>
          <tr><td>Intégrité des données</td><td>Non (texte brut)</td><td>Oui (contraintes)</td></tr>
          <tr><td>Index / Performance</td><td>Non</td><td>Oui</td></tr>
          <tr><td>Simplicité</td><td>Maximale</td><td>Complexe</td></tr>
          <tr><td>Portabilité</td><td>Universelle</td><td>Dépend du SGBD</td></tr>
        </tbody>
      </table>
      <div class="info-box info-box--info">
        <span class="info-box__icon"><i data-lucide="database"></i></span>
        <p class="info-box__text">Pensez au CSV comme une <strong>photo instantanée</strong> d'une table de base de données. C'est un excellent moyen de transporter des données, mais pas de les gérer au quotidien.</p>
      </div>
    `
  }
];


// ─────────────────────────────────────────────
//  EXEMPLES CSV
// ─────────────────────────────────────────────

const EXAMPLES = {
  contacts: {
    name: 'Contacts',
    sep: ',',
    data: `Nom,Prénom,Email,Téléphone,Ville
Dupont,Marie,marie.dupont@email.fr,06 12 34 56 78,Montpellier
Martin,Pierre,pierre.martin@email.fr,06 98 76 54 32,Lyon
Bernard,Sophie,sophie.b@email.fr,07 11 22 33 44,Paris
Leroy,Jean,"Leroy, Jean"@pro.fr,06 55 44 33 22,Marseille
Moreau,Claire,claire.moreau@email.fr,07 66 77 88 99,Toulouse`
  },
  produits: {
    name: 'Produits',
    sep: ';',
    data: `Référence;Nom;Prix HT;TVA;Stock;Catégorie
PRD-001;Clavier mécanique RGB;59,90;20%;150;Périphériques
PRD-002;Souris ergonomique;34,50;20%;230;Périphériques
PRD-003;Écran 27" IPS 4K;449,00;20%;42;Écrans
PRD-004;Câble USB-C 2m;8,90;20%;1200;Accessoires
PRD-005;"Dock USB-C (HDMI, USB, RJ45)";89,00;20%;85;Accessoires`
  },
  agenda: {
    name: 'Agenda (Google Calendar)',
    sep: ',',
    data: `Subject,Start Date,Start Time,End Date,End Time,Location,Description
Réunion d'équipe,2026-04-01,09:00,2026-04-01,10:00,Salle A,Point hebdomadaire
Formation CSV,2026-04-01,14:00,2026-04-01,17:00,Salle Info 2,Masterclass CSV - Module 1
Déjeuner client,2026-04-02,12:00,2026-04-02,13:30,Restaurant Le Jardin,RDV avec Mme Dupont
Webinaire RH,2026-04-03,10:00,2026-04-03,11:30,En ligne,Lien Zoom dans la description
Deadline projet,2026-04-05,23:59,2026-04-05,23:59,,Rendu final rapport Q1`
  },
  notes: {
    name: 'Notes élèves',
    sep: ';',
    data: `Matricule;Nom;Prénom;Comptabilité;Paie;Bureautique;Moyenne;Mention
STG-001;Dupont;Marie;14,5;16;12;14,17;Bien
STG-002;Martin;Pierre;8;10,5;15;11,17;Assez Bien
STG-003;Bernard;Sophie;17;18;16,5;17,17;Très Bien
STG-004;Leroy;Jean;6,5;9;7;7,50;Insuffisant
STG-005;Moreau;Claire;12;13,5;14;13,17;Assez Bien`
  }
};


// ─────────────────────────────────────────────
//  APPLICATIONS COMPATIBLES
// ─────────────────────────────────────────────

const APPS = [
  {
    name: 'Google Agenda',
    icon: 'calendar',
    color: 'var(--action-primary-subtle)',
    iconColor: 'var(--action-primary)',
    desc: 'Importez vos événements via un fichier CSV. Export aussi disponible.',
    tags: ['Gratuit', 'Import', 'Export']
  },
  {
    name: 'Google Contacts',
    icon: 'users',
    color: 'var(--semantic-info-bg)',
    iconColor: 'var(--semantic-info)',
    desc: 'Importez/exportez vos contacts au format CSV. Compatible Outlook.',
    tags: ['Gratuit', 'Import', 'Export']
  },
  {
    name: 'Google Sheets',
    icon: 'table',
    color: 'var(--semantic-success-bg)',
    iconColor: 'var(--semantic-success)',
    desc: 'Ouvrez et éditez des CSV directement dans le navigateur. Collaboratif.',
    tags: ['Gratuit', 'Import', 'Export']
  },
  {
    name: 'LibreOffice Calc',
    icon: 'file-spreadsheet',
    color: 'var(--semantic-success-bg)',
    iconColor: 'var(--semantic-success)',
    desc: 'Alternative gratuite à Excel. Excellente gestion des CSV avec choix de séparateur.',
    tags: ['Gratuit', 'Import', 'Export']
  },
  {
    name: 'Microsoft Excel',
    icon: 'grid-3x3',
    color: 'var(--semantic-success-bg)',
    iconColor: 'var(--semantic-success)',
    desc: 'Le tableur de référence. Ouvre les CSV nativement et propose l\'assistant d\'importation.',
    tags: ['Import', 'Export']
  },
  {
    name: 'Thunderbird',
    icon: 'mail',
    color: 'var(--action-primary-subtle)',
    iconColor: 'var(--action-primary)',
    desc: 'Client email gratuit. Import/export du carnet d\'adresses en CSV.',
    tags: ['Gratuit', 'Import', 'Export']
  },
  {
    name: 'Notion',
    icon: 'layout-grid',
    color: 'var(--surface-subtle)',
    iconColor: 'var(--text-primary)',
    desc: 'Importez un CSV pour créer une base de données Notion automatiquement.',
    tags: ['Gratuit', 'Import']
  },
  {
    name: 'Trello',
    icon: 'columns-3',
    color: 'var(--semantic-info-bg)',
    iconColor: 'var(--semantic-info)',
    desc: 'Exportez vos tableaux en CSV pour analyse ou sauvegarde.',
    tags: ['Gratuit', 'Export']
  },
  {
    name: 'Mailchimp',
    icon: 'send',
    color: 'var(--action-cta-soft)',
    iconColor: 'var(--action-cta)',
    desc: 'Importez vos listes de contacts/abonnés via CSV pour vos campagnes emailing.',
    tags: ['Gratuit', 'Import']
  }
];


// ─────────────────────────────────────────────
//  EXEMPLES CONCRETS (cards)
// ─────────────────────────────────────────────

const EXEMPLE_CARDS = [
  {
    title: 'Export comptable',
    icon: 'receipt',
    iconClass: 'card__icon--primary',
    text: 'Les logiciels comptables (EBP, Sage, Ciel) exportent les écritures en CSV pour les transmettre à l\'expert-comptable ou les intégrer dans un autre système.',
    code: `Date;Journal;Compte;Libellé;Débit;Crédit
01/03/2026;VE;411000;Client Dupont;1200,00;
01/03/2026;VE;707000;Vente marchandises;;1000,00
01/03/2026;VE;445710;TVA collectée;;200,00`
  },
  {
    title: 'Import Google Agenda',
    icon: 'calendar-plus',
    iconClass: 'card__icon--accent',
    text: 'Google Agenda accepte un CSV avec des colonnes spécifiques (Subject, Start Date, Start Time…) pour importer des événements en masse.',
    code: `Subject,Start Date,Start Time,End Date,End Time
Réunion,2026-04-01,09:00,2026-04-01,10:00
Formation,2026-04-01,14:00,2026-04-01,17:00`
  },
  {
    title: 'Gestion RH — Liste salariés',
    icon: 'briefcase',
    iconClass: 'card__icon--secondary',
    text: 'Les services RH utilisent le CSV pour échanger les données salariés entre le SIRH, la paie, et les organismes sociaux (URSSAF, mutuelle…).',
    code: `Matricule;Nom;Prénom;Poste;Service;Salaire brut
SAL-001;Dupont;Marie;Comptable;Finance;2800,00
SAL-002;Martin;Pierre;Développeur;IT;3200,00`
  },
  {
    title: 'E-commerce — Catalogue produits',
    icon: 'shopping-bag',
    iconClass: 'card__icon--warning',
    text: 'Les plateformes e-commerce (WooCommerce, Shopify, PrestaShop) permettent l\'import/export de catalogues produits via CSV.',
    code: `SKU;Nom;Prix;Stock;Catégorie;Image URL
WC-001;T-shirt Bio;24,90;500;Vêtements;/img/tshirt.jpg
WC-002;Mug Céramique;12,50;200;Accessoires;/img/mug.jpg`
  }
];


// ─────────────────────────────────────────────
//  ÉTAT DE L'OUTIL
// ─────────────────────────────────────────────

let currentStep = 1;
let csvRawText = '';
let detectedSep = ',';
let parsedRows = [];


// ─────────────────────────────────────────────
//  INITIALISATION
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderHeroPreview();
  renderChapters();
  renderApps();
  renderExemples();
  initDropzone();
  initThemeToggle();
  initScrollReveal();
  initNavHighlight();
  initSepButtons();

  // Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }
});


// ─────────────────────────────────────────────
//  HERO PREVIEW
// ─────────────────────────────────────────────

function renderHeroPreview() {
  const el = document.getElementById('heroPreview');
  if (!el) return;
  el.innerHTML =
    `<span class="csv-header-text">Nom</span><span class="csv-sep">,</span><span class="csv-header-text">Prénom</span><span class="csv-sep">,</span><span class="csv-header-text">Email</span><span class="csv-sep">,</span><span class="csv-header-text">Ville</span>\n` +
    `<span class="csv-value">Dupont</span><span class="csv-sep">,</span><span class="csv-value">Marie</span><span class="csv-sep">,</span><span class="csv-value">marie@email.fr</span><span class="csv-sep">,</span><span class="csv-value">Montpellier</span>\n` +
    `<span class="csv-value">Martin</span><span class="csv-sep">,</span><span class="csv-value">Pierre</span><span class="csv-sep">,</span><span class="csv-value">pierre@email.fr</span><span class="csv-sep">,</span><span class="csv-value">Lyon</span>\n` +
    `<span class="csv-quoted">"Leroy, Jean"</span><span class="csv-sep">,</span><span class="csv-value">Jean</span><span class="csv-sep">,</span><span class="csv-value">jean@pro.fr</span><span class="csv-sep">,</span><span class="csv-value">Paris</span>`;
}


// ─────────────────────────────────────────────
//  CHAPITRES (accordéon)
// ─────────────────────────────────────────────

function renderChapters() {
  const container = document.getElementById('chaptersContainer');
  if (!container) return;

  container.innerHTML = CHAPTERS.map((ch, i) => `
    <div class="chapter${i === 0 ? ' active' : ''}" data-reveal>
      <div class="chapter__header" onclick="toggleChapter(this)">
        <span class="chapter__number">${ch.number}</span>
        <h3 class="chapter__title">${ch.title}</h3>
        <span class="chapter__chevron"><i data-lucide="chevron-down"></i></span>
      </div>
      <div class="chapter__body">
        <div class="chapter__content">${ch.content}</div>
      </div>
    </div>
  `).join('');
}

function toggleChapter(headerEl) {
  const chapter = headerEl.closest('.chapter');
  const wasActive = chapter.classList.contains('active');

  // Fermer tous
  document.querySelectorAll('.chapter').forEach(c => c.classList.remove('active'));

  // Ouvrir le cliqué (sauf s'il était déjà ouvert)
  if (!wasActive) {
    chapter.classList.add('active');
  }

  // Re-render Lucide dans le contenu ouvert
  if (window.lucide) lucide.createIcons();
}


// ─────────────────────────────────────────────
//  APPLICATIONS GRID
// ─────────────────────────────────────────────

function renderApps() {
  const grid = document.getElementById('appsGrid');
  if (!grid) return;

  grid.innerHTML = APPS.map(app => {
    const tagClasses = { 'Gratuit': 'app-tag--free', 'Import': 'app-tag--import', 'Export': 'app-tag--export' };
    const tagsHtml = app.tags.map(t => `<span class="app-tag ${tagClasses[t] || ''}">${t}</span>`).join('');

    return `
      <div class="app-card" data-reveal>
        <div class="app-card__logo" style="background: ${app.color}; color: ${app.iconColor};">
          <i data-lucide="${app.icon}"></i>
        </div>
        <div class="app-card__info">
          <h4 class="app-card__name">${app.name}</h4>
          <p class="app-card__desc">${app.desc}</p>
          <div class="app-card__tags">${tagsHtml}</div>
        </div>
      </div>
    `;
  }).join('');
}


// ─────────────────────────────────────────────
//  EXEMPLES GRID
// ─────────────────────────────────────────────

function renderExemples() {
  const grid = document.getElementById('exemplesGrid');
  if (!grid) return;

  grid.innerHTML = EXEMPLE_CARDS.map(ex => `
    <div class="card card--accent" data-reveal>
      <div class="card__icon ${ex.iconClass}">
        <i data-lucide="${ex.icon}"></i>
      </div>
      <h4 class="card__title">${ex.title}</h4>
      <p class="card__text">${ex.text}</p>
      <div class="code-block" style="margin-top: var(--space-3);"><code>${colorizeCSV(ex.code)}</code></div>
    </div>
  `).join('');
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


// ─────────────────────────────────────────────
//  DROPZONE & FILE HANDLING
// ─────────────────────────────────────────────

function initDropzone() {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  if (!dropzone || !fileInput) return;

  dropzone.addEventListener('click', (e) => {
    if (e.target.closest('.btn')) return;
    fileInput.click();
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) readCSVFile(file);
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) readCSVFile(file);
  });
}

function readCSVFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    csvRawText = e.target.result;
    detectedSep = detectSeparator(csvRawText);
    parsedRows = parseCSV(csvRawText, detectedSep);
    goToStep(2);
  };
  reader.readAsText(file, 'UTF-8');
}

// Charger un exemple
window.loadExample = function(key) {
  const ex = EXAMPLES[key];
  if (!ex) return;
  csvRawText = ex.data;
  detectedSep = ex.sep;
  parsedRows = parseCSV(csvRawText, detectedSep);
  goToStep(2);
};


// ─────────────────────────────────────────────
//  CSV PARSING
// ─────────────────────────────────────────────

function detectSeparator(text) {
  const firstLine = text.split('\n')[0] || '';
  const counts = { ';': 0, ',': 0, '\t': 0 };
  for (const ch of firstLine) {
    if (ch in counts) counts[ch]++;
  }
  let max = ',';
  for (const [sep, count] of Object.entries(counts)) {
    if (count > counts[max]) max = sep;
  }
  return max;
}

function parseCSV(text, sep) {
  const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
  return lines.map(line => parseCSVLine(line, sep));
}

function parseCSVLine(line, sep) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === sep) {
        cells.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
  }
  cells.push(current);
  return cells;
}


// ─────────────────────────────────────────────
//  STEPPER & STEPS
// ─────────────────────────────────────────────

window.goToStep = function(step) {
  // Ne pas aller aux steps 2-5 sans données
  if (step > 1 && !csvRawText) return;

  currentStep = step;

  // Afficher/masquer les steps
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById(`step${i}`);
    if (el) el.style.display = i === step ? 'block' : 'none';
  }

  // Update stepper
  document.querySelectorAll('.stepper__step').forEach(s => {
    const sStep = parseInt(s.dataset.step);
    s.classList.remove('active', 'completed');
    if (sStep === step) s.classList.add('active');
    else if (sStep < step) s.classList.add('completed');
  });

  // Render le contenu de l'étape
  if (step === 2) renderRawText();
  if (step === 3) renderSeparation();
  if (step === 4) renderTable();
  if (step === 5) renderAnalysis();

  // Re-render Lucide
  if (window.lucide) lucide.createIcons();

  // Scroll vers l'outil
  document.getElementById('outil')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

window.resetTool = function() {
  csvRawText = '';
  parsedRows = [];
  detectedSep = ',';
  const fileInput = document.getElementById('fileInput');
  if (fileInput) fileInput.value = '';
  goToStep(1);
};


// ─────────────────────────────────────────────
//  STEP 2 — Raw Text
// ─────────────────────────────────────────────

function renderRawText() {
  const panel = document.getElementById('rawTextPanel');
  if (!panel) return;

  const lines = csvRawText.split(/\r?\n/).filter(l => l.trim() !== '');

  panel.innerHTML = lines.map((line, i) => {
    const highlighted = highlightSeparators(line, detectedSep);
    return `
      <div class="raw-line${i === 0 ? ' is-header' : ''}">
        <span class="raw-line__number">${i + 1}</span>
        <span class="raw-line__content">${highlighted}</span>
      </div>
    `;
  }).join('');

  // Update separator badge
  const sepBadge = document.getElementById('sepBadge');
  if (sepBadge) sepBadge.textContent = detectedSep === '\t' ? 'TAB' : detectedSep;

  // Update sep buttons
  updateSepButtons();
}

function highlightSeparators(line, sep) {
  let result = '';
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') {
      inQuotes = !inQuotes;
      result += `<span class="raw-char--quoted">"</span>`;
    } else if (ch === sep && !inQuotes) {
      const display = sep === '\t' ? '&rarr;' : escapeHtml(sep);
      result += `<span class="raw-char--sep">${display}</span>`;
    } else {
      result += escapeHtml(ch);
    }
  }
  return result;
}


// ─────────────────────────────────────────────
//  STEP 3 — Separation
// ─────────────────────────────────────────────

function renderSeparation() {
  const panel = document.getElementById('separationPanel');
  if (!panel) return;

  // Re-parse with current separator
  parsedRows = parseCSV(csvRawText, detectedSep);

  panel.innerHTML = parsedRows.map((row, i) => {
    const isHeader = i === 0;
    const cellsHtml = row.map(cell =>
      `<span class="sep-cell">${escapeHtml(cell) || '&nbsp;'}</span>`
    ).join('');

    const label = isHeader ? 'EN-TÊTE' : `Ligne ${i}`;
    const iconName = isHeader ? 'columns-3' : 'move-right';

    return `
      <div class="sep-row${isHeader ? ' is-header' : ''}">
        <div class="sep-row__label"><i data-lucide="${iconName}"></i> ${label}</div>
        <div class="sep-row__cells">${cellsHtml}</div>
      </div>
    `;
  }).join('');

  const sepBadge = document.getElementById('sepBadge');
  if (sepBadge) sepBadge.textContent = detectedSep === '\t' ? 'TAB' : detectedSep;

  updateSepButtons();
}

function initSepButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.sep-btn');
    if (!btn) return;

    detectedSep = btn.dataset.sep;
    parsedRows = parseCSV(csvRawText, detectedSep);

    if (currentStep === 2) renderRawText();
    if (currentStep === 3) renderSeparation();

    if (window.lucide) lucide.createIcons();
  });
}

function updateSepButtons() {
  document.querySelectorAll('.sep-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sep === detectedSep);
  });
}


// ─────────────────────────────────────────────
//  STEP 4 — Table
// ─────────────────────────────────────────────

function renderTable() {
  const panel = document.getElementById('tablePanel');
  if (!panel || parsedRows.length === 0) return;

  const headers = parsedRows[0];
  const dataRows = parsedRows.slice(1);

  const thHtml = headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
  const tbodyHtml = dataRows.map((row, i) => {
    const tds = row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('');
    return `<tr class="highlight" style="animation-delay: ${i * 0.1}s;">${tds}</tr>`;
  }).join('');

  panel.innerHTML = `
    <table class="csv-table">
      <thead><tr>${thHtml}</tr></thead>
      <tbody>${tbodyHtml}</tbody>
    </table>
  `;

  // Row count badge
  const badge = document.getElementById('rowCountBadge');
  if (badge) badge.textContent = `${dataRows.length} ligne${dataRows.length > 1 ? 's' : ''}`;

  // Stats
  const statsEl = document.getElementById('toolStats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="tool-stat">
        <i data-lucide="columns-3"></i>
        <span class="tool-stat__value">${headers.length}</span>
        <span class="tool-stat__label">colonnes</span>
      </div>
      <div class="tool-stat">
        <i data-lucide="rows-3"></i>
        <span class="tool-stat__value">${dataRows.length}</span>
        <span class="tool-stat__label">lignes de données</span>
      </div>
      <div class="tool-stat">
        <i data-lucide="text"></i>
        <span class="tool-stat__value">${csvRawText.length}</span>
        <span class="tool-stat__label">caractères</span>
      </div>
      <div class="tool-stat">
        <i data-lucide="split"></i>
        <span class="tool-stat__value">${detectedSep === '\t' ? 'TAB' : detectedSep}</span>
        <span class="tool-stat__label">séparateur</span>
      </div>
    `;
  }
}


// ─────────────────────────────────────────────
//  STEP 5 — Analysis & Matching
// ─────────────────────────────────────────────

function renderAnalysis() {
  const analysisPanel = document.getElementById('analysisPanel');
  const matchingPanel = document.getElementById('matchingPanel');
  if (!analysisPanel || !matchingPanel || parsedRows.length === 0) return;

  const headers = parsedRows[0];
  const dataRows = parsedRows.slice(1);
  const totalCells = dataRows.reduce((sum, row) => sum + row.length, 0);
  const emptyCells = dataRows.reduce((sum, row) => sum + row.filter(c => c.trim() === '').length, 0);
  const fillRate = totalCells > 0 ? Math.round((1 - emptyCells / totalCells) * 100) : 0;

  analysisPanel.innerHTML = `
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="file-text"></i> Taille du fichier</span>
      <span class="analysis-item__value">${formatBytes(csvRawText.length)}</span>
    </div>
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="rows-3"></i> Nombre de lignes</span>
      <span class="analysis-item__value">${dataRows.length}</span>
    </div>
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="columns-3"></i> Nombre de colonnes</span>
      <span class="analysis-item__value">${headers.length}</span>
    </div>
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="split"></i> Séparateur détecté</span>
      <span class="analysis-item__value">${detectedSep === '\t' ? 'Tabulation' : detectedSep === ';' ? 'Point-virgule (;)' : 'Virgule (,)'}</span>
    </div>
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="check-circle"></i> Taux de remplissage</span>
      <span class="analysis-item__value">${fillRate}%</span>
    </div>
    <div class="analysis-item">
      <span class="analysis-item__label"><i data-lucide="alert-circle"></i> Cellules vides</span>
      <span class="analysis-item__value">${emptyCells}</span>
    </div>
  `;

  // Matching : analyse par colonne
  matchingPanel.innerHTML = headers.map((header, colIdx) => {
    const values = dataRows.map(row => row[colIdx] || '').filter(v => v.trim() !== '');
    const type = detectColumnType(values);
    const samples = values.slice(0, 3);

    return `
      <div class="matching-col">
        <div class="matching-col__name">${escapeHtml(header)}</div>
        <div class="matching-col__type">Type détecté : <strong>${type}</strong></div>
        <div class="matching-col__samples">
          ${samples.map(s => `<span class="matching-sample">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function detectColumnType(values) {
  if (values.length === 0) return 'Vide';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const dateRegex = /^\d{2}[\/\-]\d{2}[\/\-]\d{4}$|^\d{4}[\/\-]\d{2}[\/\-]\d{2}$/;
  const phoneRegex = /^[\d\s\+\-\.]{8,}$/;
  const numberRegex = /^-?\d+([,\.]\d+)?$/;
  const percentRegex = /^\d+([,\.]\d+)?%$/;

  const checks = [
    { test: v => emailRegex.test(v), label: 'Email' },
    { test: v => dateRegex.test(v), label: 'Date' },
    { test: v => phoneRegex.test(v), label: 'Téléphone' },
    { test: v => percentRegex.test(v), label: 'Pourcentage' },
    { test: v => numberRegex.test(v), label: 'Nombre' },
  ];

  for (const check of checks) {
    if (values.every(v => check.test(v.trim()))) return check.label;
  }

  // Check if seems like an ID
  const uniqueRatio = new Set(values).size / values.length;
  if (uniqueRatio === 1 && values.length > 2) return 'Identifiant unique';

  return 'Texte';
}


// ─────────────────────────────────────────────
//  THEME TOGGLE
// ─────────────────────────────────────────────

function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  // Check saved preference
  const saved = localStorage.getItem('csv-masterclass-theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('csv-masterclass-theme', isDark ? 'dark' : 'light');

    // Update icon
    const icon = btn.querySelector('[data-lucide]');
    if (icon) {
      icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      if (window.lucide) lucide.createIcons();
    }
  });
}


// ─────────────────────────────────────────────
//  SCROLL REVEAL
// ─────────────────────────────────────────────

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}


// ─────────────────────────────────────────────
//  NAV HIGHLIGHT
// ─────────────────────────────────────────────

function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.topnav__link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}


// ─────────────────────────────────────────────
//  UTILITAIRES
// ─────────────────────────────────────────────

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' octets';
  return (bytes / 1024).toFixed(1) + ' Ko';
}
