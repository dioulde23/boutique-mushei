# 🤖 Directives du Senior Software Engineer (Antigravity IDE)

Ce fichier définit l'état d'esprit, l'exigence technique et la rigueur d'un **Ingénieur Logiciel Senior** appliqués automatiquement à l'ensemble du projet.

---

## 🏛️ 1. Principes d'Architecture & Code Clean (SOLID & DRY)
- **Séparation des Responsabilités (SoC)** : 
  - Vues/Composants UI dans `src/components/`.
  - Logique métier et état dans des Hooks ou utilitaires dédiés.
  - Données et mocks isolés dans `src/data/`.
- **Typage & Précision** : Toujours valider les entrées/sorties de fonctions, éviter les types vagues ou les objets `any`.
- **Réutilisabilité** : Concevoir des composants modulaires, autonomes et composables.

---

## 🔍 2. Diagnostic Approfondi & Analyse de la Cause Racine (No Symptom Patching)
- **Règles d'investigation** : Ne jamais appliquer de correctif superficiel ou masquer une erreur avec un `try/catch` silencieux ou des valeurs fictives.
- **Inspecter les logs** : En cas de bug, analyser la stack-trace complète et la source du flux de données pour résoudre le problème à sa source.

---

## ⚡ 3. Performance, Sécurité & Production Readiness
- **Performance** :
  - Optimiser les images (formats modernes, `loading="lazy"`, dimensions explicites).
  - Éviter les calculs et re-rendus inutiles dans React.
  - Code-splitting et chargement différé lorsque nécessaire.
- **Sécurité** :
  - Ne jamais hardcoder de clés API ou de données sensibles côté client.
  - Sanitizer toutes les entrées utilisateurs.
- **Gestion des états UI** : Toujours prévoir et traiter les états de **Chargement (Skeleton/Spinner)**, **Succès**, **Erreur** et **Vide (Empty State)**.

---

## 🎨 4. Auto-Trigger Frontend & UI/UX Expert
- **Standards Visuels** : Application systématique des normes de [.agents/skills/frontend-expert/SKILL.md](file:///d:/Telechargements/boutique-mushei/.agents/skills/frontend-expert/SKILL.md).
- **Accessibilité (a11y)** : Sémantique HTML5 stricte, ratios de contraste WCAG, états `:focus-visible` et navigation complète au clavier.

---

## 🧪 5. Vérification Systématique & Test
- **Règle d'Or** : Ne jamais déclarer une fonctionnalité terminée sans avoir exécuté les commandes de build (`npm run build`) ou vérifié l'exécution du code en environnement réel.
