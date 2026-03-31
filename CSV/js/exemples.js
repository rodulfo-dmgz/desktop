/**
 * CSV MASTERCLASS — exemples.js
 */

const EXEMPLES = [
  {
    title: 'Export comptable (écritures)',
    icon: 'receipt',
    iconClass: 'card__icon--primary',
    text: 'Les logiciels comptables (EBP, Sage, Ciel) exportent les écritures en CSV pour les transmettre à l\'expert-comptable ou les intégrer dans un autre système. Le format respecte le Plan Comptable Général.',
    code: `Date;Journal;Compte;Libellé;Débit;Crédit\n01/03/2026;VE;411000;Client Dupont;1200,00;\n01/03/2026;VE;707000;Vente marchandises;;1000,00\n01/03/2026;VE;445710;TVA collectée;;200,00`
  },
  {
    title: 'Import Google Agenda',
    icon: 'calendar-plus',
    iconClass: 'card__icon--accent',
    text: 'Google Agenda accepte un CSV avec des colonnes spécifiques (Subject, Start Date, Start Time…) pour importer des événements en masse. Idéal pour planifier une session de formation.',
    code: `Subject,Start Date,Start Time,End Date,End Time,Location\nRéunion,2026-04-01,09:00,2026-04-01,10:00,Salle A\nFormation,2026-04-01,14:00,2026-04-01,17:00,Salle Info`
  },
  {
    title: 'Gestion RH — Liste salariés',
    icon: 'briefcase',
    iconClass: 'card__icon--secondary',
    text: 'Les services RH utilisent le CSV pour échanger les données salariés entre le SIRH, la paie, et les organismes sociaux (URSSAF, mutuelle…). C\'est aussi le format de la DSN.',
    code: `Matricule;Nom;Prénom;Poste;Service;Salaire brut\nSAL-001;Dupont;Marie;Comptable;Finance;2800,00\nSAL-002;Martin;Pierre;Développeur;IT;3200,00`
  },
  {
    title: 'E-commerce — Catalogue produits',
    icon: 'shopping-bag',
    iconClass: 'card__icon--warning',
    text: 'WooCommerce, Shopify et PrestaShop permettent l\'import/export de catalogues produits via CSV. Un fichier peut contenir des milliers de références avec prix, stock et images.',
    code: `SKU;Nom;Prix;Stock;Catégorie;Image URL\nWC-001;T-shirt Bio;24,90;500;Vêtements;/img/tshirt.jpg\nWC-002;Mug Céramique;12,50;200;Accessoires;/img/mug.jpg`
  },
  {
    title: 'Relevé bancaire',
    icon: 'landmark',
    iconClass: 'card__icon--info',
    text: 'Les banques fournissent les relevés au format CSV. Le cabinet importe ce fichier dans son logiciel comptable pour générer automatiquement les journaux de banque et effectuer le rapprochement bancaire.',
    code: `Date;Libellé;Montant;Type\n01/03/2026;VIR SALAIRE DUPONT;-2800,00;Virement\n02/03/2026;CB AMAZON;-45,90;Carte\n03/03/2026;REM CHQ 0012345;1500,00;Chèque`
  },
  {
    title: 'Déclaration fiscale (TVA)',
    icon: 'file-check',
    iconClass: 'card__icon--success',
    text: 'Pour les déclarations de TVA ou l\'impôt sur les sociétés, on exporte des données au format CSV afin de les contrôler avant envoi à l\'administration fiscale via les télédéclarations.',
    code: `Période;Base HT;TVA collectée;TVA déductible;TVA nette\nJanvier 2026;45000,00;9000,00;6200,00;2800,00\nFévrier 2026;52000,00;10400,00;7100,00;3300,00`
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initShared('exemples', '../');

  const grid = document.getElementById('exemplesGrid');
  if (!grid) return;

  grid.innerHTML = EXEMPLES.map(ex => `
    <div class="card card--accent" data-reveal>
      <div class="card__icon ${ex.iconClass}"><i data-lucide="${ex.icon}"></i></div>
      <h4 class="card__title">${ex.title}</h4>
      <p class="card__text">${ex.text}</p>
      <div class="code-block" style="margin-top: var(--space-3);"><code>${colorizeCSV(ex.code)}</code></div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
  initScrollReveal();
});