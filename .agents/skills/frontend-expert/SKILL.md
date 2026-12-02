---
name: frontend-expert
description: Normes, ressources GitHub et meilleures pratiques pour le développement Frontend React, Tailwind CSS, UI/UX Design Systems, animations, accessibilité et performance.
---

# Frontend Expert & UI/UX Best Practices (Enrichi via GitHub Repositories)

Ce guide définit les standards d'excellence frontend et UI/UX en s'inspirant des meilleures ressources open-source de la communauté GitHub.

---

## 📚 Références & Dépôts GitHub Intégrés

- **Design Systems & UI Standards** :
  - [alexpate/awesome-design-systems](https://github.com/alexpate/awesome-design-systems) – Collection complète des grands design systems (Shopify Polaris, Material Design, Vercel Geist, IBM Carbon).
  - [kevindeasis/awesome-ui](https://github.com/kevindeasis/awesome-ui) – Ressources UI/UX, théories du design, composants et bibliothèques d'animation.
  - [dinanoviana/awesome-ui-ux-designer](https://github.com/dinanoviana/awesome-ui-ux-designer) – Bonnes pratiques de wireframing, d'ergonomie et de prototypage.

- **Frontend & Coding Guidelines** :
  - [bendc/frontend-guidelines](https://github.com/bendc/frontend-guidelines) – Standards de propreté HTML5, CSS3/Tailwind et JavaScript moderne.
  - [juntossomosmais/frontend-guideline](https://github.com/juntossomosmais/frontend-guideline) – Normes de découpage React, gestion d'état et typage.

---

## 🎨 1. UI/UX & Aesthetics (Design Systems)
- **Palette de Couleurs & Hiérarchie Visuelle** : 
  - Limiter la palette principale à 3 teintes : Primaire (Gold `#d4af37`), Secondaire (Néon `#e2f952`), et Neutre sombre/clair pour les fonds et cartes.
  - Assurer des ratios de contraste élevés conforme à WCAG AA (minimum 4.5:1).
- **Typographie Fluide** :
  - Utiliser des polices modernes (titres : *Outfit*, texte : *Inter*).
  - Appliquer une échelle typographique claire (`text-xs`, `text-sm`, `text-base`, `text-xl`, `text-3xl`, `text-5xl`).
- **Composants Pro & Micro-Interactions** :
  - Effets de survol clairs (`hover:scale-105 transition-transform duration-200`).
  - Effets de verre (*Glassmorphism*) avec `backdrop-blur-md bg-white/10` ou `bg-black/40`.
  - Ombres subtiles et bordures lumineuses (`border border-white/10 shadow-lg shadow-black/20`).

---

## ⚛️ 2. Architecture React & Composants (Clean Architecture)
- **Découpage atomique** :
  - `src/components/ui/` : Composants de base réutilisables (Boutons, Cards, Modales, Inputs).
  - `src/components/features/` : Composants métiers (Catalogue produit, Panier, Hero section).
  - `src/data/` : Données statiques ou mock de données.
- **Props & Destructuring** :
  - Déstructurer immédiatement les props avec des valeurs par défaut.
- **Icônes & Visuels** :
  - Employer `lucide-react` pour des icônes vectorielles cohérentes et légères.

---

## ♿ 3. Accessibilité (a11y) & SEO
- **HTML Sémantique** : Utiliser `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` au lieu d'abuser des `<div>`.
- **Navigation au clavier** : Assurer des anneaux de focus visibles (`focus-visible:ring-2 focus-visible:ring-gold`).
- **Media & Assets** : Toujours inclure un attribut `alt` descriptif et `loading="lazy"` sur les images sous la ligne de flottaison.

---

## 🛠️ 4. Workflow & Formatage
- **Clean Code & Formatter** : Prettier configuré avec indentation 2 espaces, semi-colons, guillemets simples en JS/JSX.
- **Zéro composant factice sans style** : Chaque composant doit comporter une interface travaillée, vivante et interactive.
