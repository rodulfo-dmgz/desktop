/**
 * CSV MASTERCLASS — tool.js
 * Outil interactif de visualisation CSV
 */

const EXAMPLES = {
  contacts: { name: 'Contacts', sep: ',', data: `Nom,Prénom,Email,Téléphone,Ville\nDupont,Marie,marie.dupont@email.fr,06 12 34 56 78,Montpellier\nMartin,Pierre,pierre.martin@email.fr,06 98 76 54 32,Lyon\nBernard,Sophie,sophie.b@email.fr,07 11 22 33 44,Paris\nLeroy,Jean,"Leroy, Jean"@pro.fr,06 55 44 33 22,Marseille\nMoreau,Claire,claire.moreau@email.fr,07 66 77 88 99,Toulouse` },
  produits: { name: 'Produits', sep: ';', data: `Référence;Nom;Prix HT;TVA;Stock;Catégorie\nPRD-001;Clavier mécanique RGB;59,90;20%;150;Périphériques\nPRD-002;Souris ergonomique;34,50;20%;230;Périphériques\nPRD-003;Écran 27" IPS 4K;449,00;20%;42;Écrans\nPRD-004;Câble USB-C 2m;8,90;20%;1200;Accessoires\nPRD-005;"Dock USB-C (HDMI, USB, RJ45)";89,00;20%;85;Accessoires` },
  agenda: { name: 'Agenda', sep: ',', data: `Subject,Start Date,Start Time,End Date,End Time,Location,Description\nRéunion d'équipe,2026-04-01,09:00,2026-04-01,10:00,Salle A,Point hebdomadaire\nFormation CSV,2026-04-01,14:00,2026-04-01,17:00,Salle Info 2,Masterclass CSV\nDéjeuner client,2026-04-02,12:00,2026-04-02,13:30,Restaurant Le Jardin,RDV Mme Dupont\nWebinaire RH,2026-04-03,10:00,2026-04-03,11:30,En ligne,Lien Zoom\nDeadline projet,2026-04-05,23:59,2026-04-05,23:59,,Rendu final rapport Q1` },
  notes: { name: 'Notes', sep: ';', data: `Matricule;Nom;Prénom;Comptabilité;Paie;Bureautique;Moyenne;Mention\nSTG-001;Dupont;Marie;14,5;16;12;14,17;Bien\nSTG-002;Martin;Pierre;8;10,5;15;11,17;Assez Bien\nSTG-003;Bernard;Sophie;17;18;16,5;17,17;Très Bien\nSTG-004;Leroy;Jean;6,5;9;7;7,50;Insuffisant\nSTG-005;Moreau;Claire;12;13,5;14;13,17;Assez Bien` }
};

let currentStep = 1;
let csvRawText = '';
let detectedSep = ',';
let parsedRows = [];

document.addEventListener('DOMContentLoaded', () => {
  initShared('outil', '../');
  initDropzone();
  initSepButtons();
});

// ── Dropzone ──
function initDropzone() {
  const dz = document.getElementById('dropzone');
  const fi = document.getElementById('fileInput');
  if (!dz || !fi) return;

  dz.addEventListener('click', (e) => { if (!e.target.closest('.btn')) fi.click(); });
  dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('dragover'); if (e.dataTransfer.files[0]) readCSVFile(e.dataTransfer.files[0]); });
  fi.addEventListener('change', (e) => { if (e.target.files[0]) readCSVFile(e.target.files[0]); });
}

function readCSVFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => { csvRawText = e.target.result; detectedSep = detectSeparator(csvRawText); parsedRows = parseCSV(csvRawText, detectedSep); goToStep(2); };
  reader.readAsText(file, 'UTF-8');
}

window.loadExample = function(key) {
  const ex = EXAMPLES[key]; if (!ex) return;
  csvRawText = ex.data; detectedSep = ex.sep;
  parsedRows = parseCSV(csvRawText, detectedSep);
  goToStep(2);
};

// ── CSV Parsing ──
function detectSeparator(text) {
  const fl = text.split('\n')[0] || '';
  const c = { ';': 0, ',': 0, '\t': 0 };
  for (const ch of fl) { if (ch in c) c[ch]++; }
  let max = ','; for (const [s, n] of Object.entries(c)) { if (n > c[max]) max = s; }
  return max;
}

function parseCSV(text, sep) {
  return text.split(/\r?\n/).filter(l => l.trim() !== '').map(l => parseCSVLine(l, sep));
}

function parseCSVLine(line, sep) {
  const cells = []; let cur = ''; let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) { if (ch === '"') { if (i+1 < line.length && line[i+1] === '"') { cur += '"'; i++; } else { inQ = false; } } else { cur += ch; } }
    else { if (ch === '"') { inQ = true; } else if (ch === sep) { cells.push(cur); cur = ''; } else { cur += ch; } }
  }
  cells.push(cur); return cells;
}

// ── Stepper ──
window.goToStep = function(step) {
  if (step > 1 && !csvRawText) return;
  currentStep = step;
  for (let i = 1; i <= 5; i++) { const el = document.getElementById(`step${i}`); if (el) el.style.display = i === step ? 'block' : 'none'; }
  document.querySelectorAll('.stepper__step').forEach(s => { const n = parseInt(s.dataset.step); s.classList.remove('active', 'completed'); if (n === step) s.classList.add('active'); else if (n < step) s.classList.add('completed'); });
  if (step === 2) renderRawText();
  if (step === 3) renderSeparation();
  if (step === 4) renderTable();
  if (step === 5) renderAnalysis();
  if (window.lucide) lucide.createIcons();
};

window.resetTool = function() {
  csvRawText = ''; parsedRows = []; detectedSep = ',';
  const fi = document.getElementById('fileInput'); if (fi) fi.value = '';
  goToStep(1);
};

// ── Step 2: Raw Text ──
function renderRawText() {
  const panel = document.getElementById('rawTextPanel'); if (!panel) return;
  const lines = csvRawText.split(/\r?\n/).filter(l => l.trim() !== '');
  panel.innerHTML = lines.map((line, i) => `<div class="raw-line${i === 0 ? ' is-header' : ''}"><span class="raw-line__number">${i + 1}</span><span class="raw-line__content">${highlightSeparators(line, detectedSep)}</span></div>`).join('');
  updateSepBadge();
}

function highlightSeparators(line, sep) {
  let r = ''; let inQ = false;
  for (const ch of line) {
    if (ch === '"') { inQ = !inQ; r += `<span class="raw-char--quoted">"</span>`; }
    else if (ch === sep && !inQ) { r += `<span class="raw-char--sep">${sep === '\t' ? '&rarr;' : escapeHtml(sep)}</span>`; }
    else { r += escapeHtml(ch); }
  }
  return r;
}

// ── Step 3: Separation ──
function renderSeparation() {
  const panel = document.getElementById('separationPanel'); if (!panel) return;
  parsedRows = parseCSV(csvRawText, detectedSep);
  panel.innerHTML = parsedRows.map((row, i) => {
    const isH = i === 0;
    const cells = row.map(c => `<span class="sep-cell">${escapeHtml(c) || '&nbsp;'}</span>`).join('');
    return `<div class="sep-row${isH ? ' is-header' : ''}"><div class="sep-row__label"><i data-lucide="${isH ? 'columns-3' : 'move-right'}"></i> ${isH ? 'EN-TÊTE' : 'Ligne ' + i}</div><div class="sep-row__cells">${cells}</div></div>`;
  }).join('');
  updateSepBadge(); updateSepButtons();
}

function initSepButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.sep-btn'); if (!btn) return;
    detectedSep = btn.dataset.sep;
    parsedRows = parseCSV(csvRawText, detectedSep);
    if (currentStep === 2) renderRawText();
    if (currentStep === 3) renderSeparation();
    if (window.lucide) lucide.createIcons();
  });
}

function updateSepBadge() {
  const b = document.getElementById('sepBadge'); if (b) b.textContent = detectedSep === '\t' ? 'TAB' : detectedSep;
  updateSepButtons();
}

function updateSepButtons() {
  document.querySelectorAll('.sep-btn').forEach(b => b.classList.toggle('active', b.dataset.sep === detectedSep));
}

// ── Step 4: Table ──
function renderTable() {
  const panel = document.getElementById('tablePanel'); if (!panel || parsedRows.length === 0) return;
  const headers = parsedRows[0]; const data = parsedRows.slice(1);
  panel.innerHTML = `<table class="csv-table"><thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${data.map((r, i) => `<tr class="highlight" style="animation-delay:${i * 0.08}s;">${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const badge = document.getElementById('rowCountBadge'); if (badge) badge.textContent = `${data.length} ligne${data.length > 1 ? 's' : ''}`;
  const stats = document.getElementById('toolStats');
  if (stats) stats.innerHTML = `<div class="tool-stat"><i data-lucide="columns-3"></i><span class="tool-stat__value">${headers.length}</span><span class="tool-stat__label">colonnes</span></div><div class="tool-stat"><i data-lucide="rows-3"></i><span class="tool-stat__value">${data.length}</span><span class="tool-stat__label">lignes</span></div><div class="tool-stat"><i data-lucide="text"></i><span class="tool-stat__value">${csvRawText.length}</span><span class="tool-stat__label">caractères</span></div><div class="tool-stat"><i data-lucide="split"></i><span class="tool-stat__value">${detectedSep === '\t' ? 'TAB' : detectedSep}</span><span class="tool-stat__label">séparateur</span></div>`;
}

// ── Step 5: Analysis & Matching ──
function renderAnalysis() {
  const ap = document.getElementById('analysisPanel');
  const mp = document.getElementById('matchingPanel');
  if (!ap || !mp || parsedRows.length === 0) return;

  const headers = parsedRows[0]; const data = parsedRows.slice(1);
  const totalCells = data.reduce((s, r) => s + r.length, 0);
  const emptyCells = data.reduce((s, r) => s + r.filter(c => c.trim() === '').length, 0);
  const fillRate = totalCells > 0 ? Math.round((1 - emptyCells / totalCells) * 100) : 0;

  ap.innerHTML = [
    ['file-text', 'Taille du fichier', formatBytes(csvRawText.length)],
    ['rows-3', 'Nombre de lignes', data.length],
    ['columns-3', 'Nombre de colonnes', headers.length],
    ['split', 'Séparateur détecté', detectedSep === '\t' ? 'Tabulation' : detectedSep === ';' ? 'Point-virgule (;)' : 'Virgule (,)'],
    ['check-circle', 'Taux de remplissage', fillRate + '%'],
    ['alert-circle', 'Cellules vides', emptyCells]
  ].map(([icon, label, value]) => `<div class="analysis-item"><span class="analysis-item__label"><i data-lucide="${icon}"></i> ${label}</span><span class="analysis-item__value">${value}</span></div>`).join('');

  mp.innerHTML = headers.map((h, ci) => {
    const vals = data.map(r => r[ci] || '').filter(v => v.trim() !== '');
    const type = detectColumnType(vals);
    const samples = vals.slice(0, 3).map(s => `<span class="matching-sample">${escapeHtml(s)}</span>`).join('');
    return `<div class="matching-col"><div class="matching-col__name">${escapeHtml(h)}</div><div class="matching-col__type">Type détecté : <strong>${type}</strong></div><div class="matching-col__samples">${samples}</div></div>`;
  }).join('');
}

function detectColumnType(values) {
  if (values.length === 0) return 'Vide';
  const tests = [
    [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Email'],
    [v => /^\d{2}[\/\-]\d{2}[\/\-]\d{4}$|^\d{4}[\/\-]\d{2}[\/\-]\d{2}$/.test(v), 'Date'],
    [v => /^[\d\s\+\-\.]{8,}$/.test(v), 'Téléphone'],
    [v => /^\d+([,\.]\d+)?%$/.test(v), 'Pourcentage'],
    [v => /^-?\d+([,\.]\d+)?$/.test(v), 'Nombre'],
  ];
  for (const [fn, label] of tests) { if (values.every(v => fn(v.trim()))) return label; }
  if (new Set(values).size === values.length && values.length > 2) return 'Identifiant unique';
  return 'Texte';
}