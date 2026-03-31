# CSV Masterclass

Ressource pédagogique interactive pour comprendre, créer et maîtriser le format CSV.

## Fonctionnalités

- **Cours complet en 7 chapitres** — De la définition aux pièges avancés, avec exemples de code colorisés
- **Outil interactif en 5 étapes** — Upload ou sélection d'exemple, visualisation du texte brut, découpage, tableau structuré, analyse et matching des données
- **Applications compatibles** — Vitrine des apps gratuites qui utilisent le CSV (Google Agenda, Sheets, LibreOffice, etc.)
- **Exemples concrets** — Comptabilité, RH, e-commerce, agenda
- **Mode sombre** — Toggle clair/sombre avec persistance localStorage
- **Responsive** — Mobile, tablette, desktop

## Stack technique

- HTML5 / CSS3 / JavaScript vanilla
- Zéro framework, zéro dépendance serveur
- Icônes : [Lucide](https://lucide.dev) via CDN
- Polices : Space Grotesk, Plus Jakarta Sans, JetBrains Mono (Google Fonts)
- Design system : tokens CSS (`@layer`) avec palette RD Formation

## Déploiement GitHub Pages

```bash
git init
git add .
git commit -m "CSV Masterclass — v1.0"
git remote add origin https://github.com/<username>/csv-masterclass.git
git push -u origin main
```

Activer GitHub Pages dans Settings > Pages > Source : `main` / `/ (root)`.

## Architecture

```
csv-masterclass/
├── index.html
├── css/
│   ├── main.css              # Point d'entrée (imports)
│   ├── base/
│   │   ├── variables.css      # Design tokens
│   │   ├── reset.css          # Normalisation
│   │   └── typography.css     # Typographie
│   ├── components/
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   └── forms.css
│   ├── layout/
│   │   └── layout.css
│   ├── animations/
│   │   └── animations.css
│   └── modules/
│       ├── hero.css
│       ├── course.css
│       ├── tool.css
│       └── apps.css
├── js/
│   └── app.js                 # Logique complète (cours, outil, parsing)
└── assets/
    ├── icons/
    └── images/
```

## Auteur

**RD Formation** — Montpellier, 2026  
[rodulfo-dmgz.github.io](https://rodulfo-dmgz.github.io)
