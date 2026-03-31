/**
 * CSV MASTERCLASS — cours.js
 * Chapitres accordéon — contenu basé sur le guide pédagogique
 */

const CHAPTERS = [
  {
    number: '01',
    title: "Qu'est-ce qu'un fichier CSV ?",
    content: `
      <p>CSV signifie <strong>Comma-Separated Values</strong> — « valeurs séparées par des virgules ». C'est un format de fichier texte dans lequel chaque ligne correspond à un enregistrement et chaque colonne est séparée par un caractère délimiteur, le plus souvent une virgule ou un point-virgule.</p>
      <p>Concrètement, un fichier CSV ressemble à ceci :</p>
      <div class="code-block"><code><span class="code-header">Date</span><span class="code-sep">;</span><span class="code-header">Libellé</span><span class="code-sep">;</span><span class="code-header">Débit</span><span class="code-sep">;</span><span class="code-header">Crédit</span>
<span class="code-string">01/03/2026</span><span class="code-sep">;</span><span class="code-string">Facture fournisseur</span><span class="code-sep">;</span><span class="code-string">1 200,00</span><span class="code-sep">;</span>
<span class="code-string">05/03/2026</span><span class="code-sep">;</span><span class="code-string">Vente client</span><span class="code-sep">;</span><span class="code-sep">;</span><span class="code-string">850,00</span></code></div>
      <p>Il répond à un besoin universel : <strong>échanger des données structurées</strong> entre des logiciels qui ne parlent pas le même langage. En comptabilité, vous aurez constamment à importer ou exporter des écritures, des relevés bancaires, des fichiers de paie, etc.</p>
      <div class="info-box info-box--tip">
        <span class="info-box__icon"><i data-lucide="lightbulb"></i></span>
        <p class="info-box__text">Un fichier CSV n'est pas un format propriétaire. Il peut être ouvert avec un simple <strong>Bloc-notes</strong>, un tableur (Excel, LibreOffice Calc) ou importé directement dans un logiciel de comptabilité (Ciel, EBP, Sage, etc.).</p>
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
        <thead><tr><th>Critère</th><th>CSV</th><th>Excel (.xlsx)</th><th>JSON</th><th>Base de données</th></tr></thead>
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
    title: "Comment est construit un CSV ? (structure)",
    content: `
      <p>Un fichier CSV repose sur <strong>3 règles simples</strong> :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Première ligne (optionnelle)</strong> : elle contient souvent les en-têtes de colonnes</li>
        <li><i data-lucide="arrow-right"></i><strong>Lignes suivantes</strong> : chaque ligne correspond à un enregistrement</li>
        <li><i data-lucide="arrow-right"></i><strong>Séparateur</strong> : selon la norme française, on utilise souvent le point-virgule <code>;</code> car la virgule sert de séparateur décimal. En norme anglo-saxonne, c'est la virgule <code>,</code></li>
      </ul>
      <div class="code-block"><code><span class="code-comment">-- Ligne 1 : EN-TÊTE (noms des colonnes)</span>
<span class="code-header">id</span><span class="code-sep">;</span><span class="code-header">nom</span><span class="code-sep">;</span><span class="code-header">prix</span><span class="code-sep">;</span><span class="code-header">stock</span>
<span class="code-comment">-- Lignes suivantes : DONNÉES</span>
<span class="code-string">1</span><span class="code-sep">;</span><span class="code-string">Clavier USB</span><span class="code-sep">;</span><span class="code-string">29,99</span><span class="code-sep">;</span><span class="code-string">150</span>
<span class="code-string">2</span><span class="code-sep">;</span><span class="code-string">Souris sans fil</span><span class="code-sep">;</span><span class="code-string">19,50</span><span class="code-sep">;</span><span class="code-string">340</span>
<span class="code-string">3</span><span class="code-sep">;</span><span class="code-string">"Écran 27"" IPS"</span><span class="code-sep">;</span><span class="code-string">299,00</span><span class="code-sep">;</span><span class="code-string">42</span></code></div>
      <div class="info-box info-box--warning">
        <span class="info-box__icon"><i data-lucide="alert-triangle"></i></span>
        <p class="info-box__text"><strong>Les guillemets</strong> servent à encadrer les valeurs qui contiennent le séparateur ou des retours à la ligne. Un guillemet dans la valeur est doublé : <code>""</code>. C'est une source fréquente d'erreurs lors d'imports manuels.</p>
      </div>
    `
  },
  {
    number: '05',
    title: "Comment créer un CSV ?",
    content: `
      <p>Plusieurs méthodes :</p>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Avec un tableur</strong> (Excel, Google Sheets, LibreOffice Calc) — créez votre tableau puis « Enregistrer sous &rarr; CSV »</li>
        <li><i data-lucide="arrow-right"></i><strong>Avec un éditeur de texte</strong> (Bloc-notes, Notepad++, VS Code) — utile pour corriger rapidement un fichier mal formé</li>
        <li><i data-lucide="arrow-right"></i><strong>Par export d'un logiciel</strong> — la plupart des applications métier proposent Importer/Exporter au format CSV</li>
        <li><i data-lucide="arrow-right"></i><strong>Par programmation</strong> — Python, JavaScript, VBA, PHP…</li>
      </ul>
      <div class="code-block"><code><span class="code-comment">-- Dans le Bloc-notes, tapez :</span>
<span class="code-header">Nom</span><span class="code-sep">;</span><span class="code-header">Prénom</span><span class="code-sep">;</span><span class="code-header">Ville</span>
<span class="code-string">Dupont</span><span class="code-sep">;</span><span class="code-string">Marie</span><span class="code-sep">;</span><span class="code-string">Montpellier</span>
<span class="code-string">Martin</span><span class="code-sep">;</span><span class="code-string">Pierre</span><span class="code-sep">;</span><span class="code-string">Lyon</span>

<span class="code-comment">-- Sauvegardez avec l'extension .csv</span></code></div>
      <div class="info-box info-box--tip">
        <span class="info-box__icon"><i data-lucide="lightbulb"></i></span>
        <p class="info-box__text"><strong>Astuce Excel :</strong> quand vous ouvrez un CSV et que tout s'affiche dans la colonne A, utilisez <strong>Données &rarr; Convertir</strong> et choisissez le bon séparateur (point-virgule) pour obtenir une structure exploitable.</p>
      </div>
    `
  },
  {
    number: '06',
    title: "Les particularités, avantages et pièges du CSV",
    content: `
      <h4 style="margin-bottom: var(--space-3);">Avantages</h4>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Universalité :</strong> lisible par n'importe quel logiciel</li>
        <li><i data-lucide="arrow-right"></i><strong>Légèreté :</strong> fichier très petit, facile à envoyer par email ou à stocker</li>
        <li><i data-lucide="arrow-right"></i><strong>Ouverture :</strong> on peut inspecter le contenu avec un simple éditeur de texte</li>
        <li><i data-lucide="arrow-right"></i><strong>Automatisation :</strong> idéal pour des traitements par lots (scripts, macros)</li>
      </ul>
      <h4 style="margin-top: var(--space-6); margin-bottom: var(--space-3);">Limites et pièges</h4>
      <ul>
        <li><i data-lucide="arrow-right"></i><strong>Encodage :</strong> UTF-8, ANSI, Latin-1… Les accents (é, è, ç) apparaissent « cassés » si l'encodage est incorrect</li>
        <li><i data-lucide="arrow-right"></i><strong>Séparateur variable :</strong> virgule aux USA, point-virgule en France, tabulation parfois</li>
        <li><i data-lucide="arrow-right"></i><strong>Pas de typage :</strong> tout est texte. Un « 42 » est stocké comme texte, c'est le logiciel qui interprète</li>
        <li><i data-lucide="arrow-right"></i><strong>Pas de mise en forme :</strong> pas de formules, pas de couleurs, pas de cellules fusionnées</li>
        <li><i data-lucide="arrow-right"></i><strong>Risque d'erreur :</strong> un en-tête mal nommé ou une colonne décalée peut fausser tout l'import</li>
        <li><i data-lucide="arrow-right"></i><strong>Guillemets :</strong> si une donnée contient le séparateur, il faut l'encadrer — pas toujours bien géré</li>
      </ul>
      <div class="info-box info-box--warning">
        <span class="info-box__icon"><i data-lucide="alert-triangle"></i></span>
        <p class="info-box__text"><strong>Piège classique :</strong> Excel transforme les codes postaux « 01000 » en « 1000 ». Pour éviter cela, importez via <strong>Données &rarr; Importer</strong> et forcez le type « Texte » sur les colonnes concernées.</p>
      </div>
    `
  },
  {
    number: '07',
    title: "Un fichier CSV est-il une base de données ?",
    content: `
      <p><strong>Non.</strong> Un fichier CSV n'est <strong>pas</strong> une base de données, même s'il en a l'apparence. Pensez au CSV comme une <strong>photo instantanée</strong> d'une table — un excellent moyen de transporter des données, mais pas de les gérer au quotidien.</p>
      <table class="compare-table">
        <thead><tr><th>Fonctionnalité</th><th>CSV</th><th>Base de données (SQL)</th></tr></thead>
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
        <p class="info-box__text">Dans un cabinet comptable, le CSV est l'outil d'échange standard entre le client (qui transmet ses relevés), le cabinet (qui les traite) et les administrations (qui reçoivent les déclarations). Mais le stockage quotidien se fait dans un SGBD.</p>
      </div>
    `
  }
];

// ── Rendu ──
document.addEventListener('DOMContentLoaded', () => {
  initShared('cours', '../');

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

  if (window.lucide) lucide.createIcons();
  initScrollReveal();
});

function toggleChapter(headerEl) {
  const chapter = headerEl.closest('.chapter');
  const wasActive = chapter.classList.contains('active');
  document.querySelectorAll('.chapter').forEach(c => c.classList.remove('active'));
  if (!wasActive) chapter.classList.add('active');
  if (window.lucide) lucide.createIcons();
}