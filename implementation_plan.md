# 🔍 Audit Complet — Boutique Mushei Street Dakar

## Structure du Projet

| Fichier | Chemin | Statut |
|---------|--------|--------|
| [index.html](file:///d:/Telechargements/boutique-mushei/index.html) | Racine | ⚠️ Problèmes |
| [package.json](file:///d:/Telechargements/boutique-mushei/package.json) | Racine | ✅ OK (améliorable) |
| [vite.config.js](file:///d:/Telechargements/boutique-mushei/vite.config.js) | Racine | ✅ OK |
| [.prettierrc](file:///d:/Telechargements/boutique-mushei/.prettierrc) | Racine | ✅ OK |
| [.vscode/settings.json](file:///d:/Telechargements/boutique-mushei/.vscode/settings.json) | Config | ✅ OK |
| [main.jsx](file:///d:/Telechargements/boutique-mushei/src/main.jsx) | Entrée React | ✅ OK |
| [App.jsx](file:///d:/Telechargements/boutique-mushei/src/App.jsx) | App principale | ⚠️ Améliorable |
| [index.css](file:///d:/Telechargements/boutique-mushei/src/index.css) | Design system | ⚠️ Incomplet |
| [products.js](file:///d:/Telechargements/boutique-mushei/src/data/products.js) | Données | ⚠️ Problèmes |
| [Navbar.jsx](file:///d:/Telechargements/boutique-mushei/src/components/Navbar.jsx) | Composant | ⚠️ Problèmes |
| [Hero.jsx](file:///d:/Telechargements/boutique-mushei/src/components/Hero.jsx) | Composant | ✅ OK (mineur) |
| [ProductGrid.jsx](file:///d:/Telechargements/boutique-mushei/src/components/ProductGrid.jsx) | Composant | ⚠️ Problèmes |
| [QuickViewModal.jsx](file:///d:/Telechargements/boutique-mushei/src/components/QuickViewModal.jsx) | Composant | 🔴 Problème React |
| [CartDrawer.jsx](file:///d:/Telechargements/boutique-mushei/src/components/CartDrawer.jsx) | Composant | ⚠️ Problèmes |
| [FounderStory.jsx](file:///d:/Telechargements/boutique-mushei/src/components/FounderStory.jsx) | Composant | ✅ OK |
| [LocationSocials.jsx](file:///d:/Telechargements/boutique-mushei/src/components/LocationSocials.jsx) | Composant | ⚠️ Mineur |
| [Footer.jsx](file:///d:/Telechargements/boutique-mushei/src/components/Footer.jsx) | Composant | ✅ OK |

---

## 🔴 PROBLÈMES CRITIQUES

### 1. Violation des Règles de Hooks React — [QuickViewModal.jsx](file:///d:/Telechargements/boutique-mushei/src/components/QuickViewModal.jsx#L6-L11)

```jsx
// Ligne 6 : return anticipé AVANT les hooks
if (!product) return null;

// Lignes 8-11 : hooks appelés après un return conditionnel
const [selectedSize, setSelectedSize] = useState(...);
const [selectedColor, setSelectedColor] = useState(...);
const [quantity, setQuantity] = useState(1);
const [addedSuccess, setAddedSuccess] = useState(false);
```

> [!CAUTION]
> **Violation de la règle n°1 des Hooks React** : les hooks doivent être appelés inconditionnellement, toujours dans le même ordre. Le `return null` en ligne 6 fait que les hooks ne sont appelés que conditionnellement. **Cela peut crasher en production.**

---

### 2. Tailwind CSS via CDN — Conflit d'architecture

Le projet utilise **Vite + React** comme bundler, mais charge **Tailwind CSS via CDN** dans [index.html](file:///d:/Telechargements/boutique-mushei/index.html#L11) :

```html
<script src="https://cdn.tailwindcss.com"></script>
```

> [!WARNING]
> - Le CDN Tailwind est **déconseillé en production** (performances médiocres, fichier JS lourd au runtime)
> - **Conflit potentiel** avec le design system CSS custom dans [index.css](file:///d:/Telechargements/boutique-mushei/src/index.css) — certaines classes `.text-gold` existent en double (Tailwind + CSS)
> - Les classes Tailwind ne sont **pas purgées** → tout le framework est chargé

---

### 3. Animations non définies — Classes CSS mortes

Les classes suivantes sont **utilisées dans les composants** mais **jamais définies** ni dans `index.css` ni dans la config Tailwind :

| Classe | Utilisée dans | Définie ? |
|--------|---------------|-----------|
| `animate-fadeIn` | QuickViewModal, Navbar, CartDrawer | ❌ Non |
| `animate-slideUp` | App.jsx (toast) | ❌ Non |
| `animate-slideDown` | Navbar (menu mobile) | ❌ Non |
| `no-scrollbar` | ProductGrid (filtres) | ❌ Non |
| `backdrop-blur-xs` | ProductGrid (hover overlay) | ❌ Non — valeur inexistante dans Tailwind |

> [!IMPORTANT]
> Conséquence : **Aucune animation** ne fonctionne. Les éléments apparaissent/disparaissent sans transition, dégradant fortement l'UX.

---

### 4. Numéro WhatsApp factice — [products.js](file:///d:/Telechargements/boutique-mushei/src/data/products.js#L89-L90)

```js
phoneWhatsApp: '+221770000000',
formattedWhatsApp: '221770000000',
```

> [!WARNING]
> Le numéro est clairement un **placeholder** (`770000000`). **Tous les liens WhatsApp du site** (Navbar, Hero, ProductGrid, QuickViewModal, CartDrawer, LocationSocials, Footer) pointent vers un faux numéro. Les clients ne peuvent pas commander.

---

## ⚠️ PROBLÈMES IMPORTANTS

### 5. Pas de fichier `.gitignore`

Le dossier `node_modules/` et `dist/` ne sont pas ignorés. S'ils sont sous version control, ça gonfle inutilement le repo.

### 6. Images réutilisées pour différents produits — [products.js](file:///d:/Telechargements/boutique-mushei/src/data/products.js)

| Produit | Image | Problème |
|---------|-------|----------|
| Hoodie Gold Edition | `/assets/hoodie.jpg` | ✅ |
| Casquette Snapback | `/assets/cap.jpg` | ✅ |
| Ensemble Tracksuit | `/assets/hero.jpg` | ⚠️ Réutilise l'image hero |
| T-Shirt Oversized | `/assets/hoodie.jpg` | ⚠️ Même image que le hoodie |
| Sac Banane Tactical | `/assets/cap.jpg` | ⚠️ Même image que la casquette |

> Seulement **3 images** pour **5 produits**. Le catalogue manque de crédibilité.

### 7. Faute d'orthographe dans CartDrawer — [CartDrawer.jsx](file:///d:/Telechargements/boutique-mushei/src/components/CartDrawer.jsx#L24)

```js
text += `*Total de la commande: ${formattedTotal}*%0A%0AMerçi de me recontacter...`;
//                                                          ^^^^^ 
// "Merçi" → "Merci"
```

### 8. Faute d'orthographe dans LocationSocials — [LocationSocials.jsx](file:///d:/Telechargements/boutique-mushei/src/components/LocationSocials.jsx#L82)

```jsx
<span>Communauté Officielles</span>
//          ^^^^^^^^^^^^ → "Officielle" (singulier)
```

### 9. Accessibilité (a11y) insuffisante

- **CartDrawer** : pas de `aria-label` sur le bouton fermer, pas de focus trap dans le drawer ouvert
- **QuickViewModal** : pas de gestion `Escape` pour fermer, pas de focus trap
- **CartDrawer** : click sur le backdrop ne ferme pas le drawer
- **Boutons `+` / `-`** de quantité : pas de `aria-label` descriptif
- Le `<main>` n'a pas de `role` ou `aria-labelledby`

### 10. Gestion du panier incohérente : `color` non prise en compte

Dans [App.jsx](file:///d:/Telechargements/boutique-mushei/src/App.jsx#L41), `handleUpdateQuantity` et `handleRemoveItem` identifient un item par `(id, size)` uniquement, **ignorant la couleur**. Si un même produit en même taille mais 2 couleurs différentes est ajouté, les actions quantité/suppression agissent sur le mauvais item.

### 11. Le `CartDrawer` ne se ferme pas au click du backdrop

L'overlay `bg-black/75` dans [CartDrawer.jsx](file:///d:/Telechargements/boutique-mushei/src/components/CartDrawer.jsx#L29) n'a pas de `onClick={onClose}`, contrairement à ce qu'on attendrait pour un drawer.

### 12. Pas de `loading="lazy"` ni `width`/`height` sur les images

Toutes les `<img>` dans Hero, ProductGrid, QuickViewModal, FounderStory manquent d'attributs d'optimisation des performances.

### 13. Le favicon pointe vers une image JPG de 700 Ko

```html
<link rel="icon" type="image/svg+xml" href="/assets/cap.jpg" />
```

Un JPG de 722 Ko comme favicon, avec un `type="image/svg+xml"` incorrect. Devrait être un `.ico` ou un petit `.png`.

---

## ✅ CE QUI VA BIEN

1. **Architecture** : Bonne séparation des composants (Navbar, Hero, ProductGrid, QuickViewModal, CartDrawer, FounderStory, LocationSocials, Footer)
2. **Design system CSS** : Variables CSS bien structurées dans `index.css` (couleurs, ombres, transitions, rayons)
3. **Données centralisées** : `products.js` exporte bien `PRODUCTS`, `CATEGORIES`, `STORE_INFO` — source unique de vérité
4. **Fonctionnalité panier** : add/update/remove fonctionne, toast de confirmation présent
5. **Conversion de devises** : Toggle FCFA/EUR fonctionnel et cohérent
6. **Recherche** : Filtre par nom, catégorie et description
7. **Design premium** : Bonne palette gold/dark, glassmorphism, hover effects
8. **SEO** : Title et meta description corrects, `lang="fr"` présent
9. **Google Fonts** : Inter + Outfit bien chargés avec `preconnect`
10. **WhatsApp deep-links** : Génération de messages personnalisés avec nom produit, taille, quantité

---

## ❓ Questions à résoudre AVANT correction

> [!IMPORTANT]
> Je dois avoir vos réponses pour ne pas partir dans la mauvaise direction.

### Q1 — Tailwind CSS : garder ou remplacer ?
Le projet utilise Tailwind via CDN (déconseillé en production). Trois options :
- **A)** Installer Tailwind correctement via npm (avec purge, PostCSS, config dédiée)
- **B)** Migrer tout vers du CSS vanilla (utiliser uniquement `index.css`, supprimer le CDN Tailwind)
- **C)** Garder le CDN tel quel (rapide mais non optimal en perf)

### Q2 — Numéro WhatsApp réel
Le numéro actuel `+221770000000` est un placeholder. Quel est le vrai numéro WhatsApp de la boutique Mushei Street ?

### Q3 — Images produits manquantes
5 produits mais seulement 3 images. Souhaitez-vous :
- **A)** Que je génère des images pour les produits manquants (T-Shirt, Sac Banane, Ensemble Tracksuit) ?
- **B)** Que vous fournissiez vos propres images ?
- **C)** Garder les images actuelles en attendant ?

### Q4 — Favicon
Le favicon actuel est un JPG de 700 Ko mal typé. Souhaitez-vous :
- **A)** Que je génère un vrai favicon (icône M dorée, petit format) ?
- **B)** Que vous fournissiez votre propre logo ?

### Q5 — Catalogue produits
Les 5 produits actuels sont-ils les bons ? Y a-t-il des produits à ajouter, modifier ou supprimer ? Les prix sont-ils corrects ?

### Q6 — Informations boutique
Les informations suivantes sont-elles correctes ? :
- **Adresse** : Rond-Point Yoff / Ouest Foire, Dakar, Sénégal
- **Horaires** : Lundi — Samedi : 10h00 - 20h30
- **Instagram** : @mushei_street
- **TikTok** : @mushei_street
- **Fondateur** : Moussa Diouf

### Q7 — Fonctionnalités supplémentaires
Souhaitez-vous que j'ajoute des fonctionnalités pendant la correction ? Par exemple :
- Newsletter / capture d'email
- Galerie Instagram embarquée
- Google Maps intégré pour la boutique
- Page « Mentions légales »
- PWA (installable sur mobile)

---

## Plan de corrections prévu (après vos réponses)

Voici la liste complète des corrections techniques que j'appliquerai :

1. **Fix critique** : Déplacer les hooks avant le `return null` dans `QuickViewModal.jsx`
2. **Fix animations** : Définir `fadeIn`, `slideUp`, `slideDown`, `no-scrollbar` dans le CSS
3. **Fix `backdrop-blur-xs`** : Remplacer par `backdrop-blur-sm` (valeur Tailwind valide)
4. **Fix orthographe** : "Merçi" → "Merci", "Officielles" → "Officielle"
5. **Fix panier** : Prendre en compte `color` dans `handleUpdateQuantity` et `handleRemoveItem`
6. **Fix CartDrawer** : Click backdrop ferme le drawer + touche `Escape`
7. **Fix QuickViewModal** : Fermeture `Escape` + click backdrop
8. **Fix favicon** : Corriger type MIME + optimiser la taille
9. **Fix images** : Ajouter `loading="lazy"` + attributs `width`/`height`
10. **Fix a11y** : Ajouter `aria-label` aux boutons, focus trap modaux
11. **Créer `.gitignore`** : Ignorer `node_modules/`, `dist/`
12. **Résoudre la question Tailwind** selon votre choix (Q1)
13. **Mettre le vrai numéro WhatsApp** selon votre réponse (Q2)

