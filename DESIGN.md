---
name: Glowworld Hair
description: Boutique française de clips et extensions capillaires, chaleureuse et premium, accessible (12-45 €).
colors:
  ivory: "#F5F0EB"
  blush-white: "#FDF7F3"
  white: "#FFFFFF"
  terracotta: "#C4714A"
  terracotta-ink: "#9C4F2B"
  sand: "#D4B896"
  cocoa: "#8B5E3C"
  cocoa-deep: "#5A4035"
  line: "#D9C6AD"
typography:
  display:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(2.2rem, 7vw, 4.5rem)"
    fontWeight: 400
  headline:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(1.4rem, 4vw, 2.8rem)"
    fontWeight: 400
  title:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 400
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  button:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.02em"
  badge:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "99px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "64px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.ivory}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "14px 32px"
  promo-banner:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.ivory}"
    typography: "{typography.body}"
    padding: "8px 16px"
  button-dark:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.ivory}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "14px 32px"
  product-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.md}"
    padding: "16px"
  badge:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.ivory}"
    typography: "{typography.badge}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  quiz-option:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  footer:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.ivory}"
    padding: "48px 16px 24px"
---

# Design System: Glowworld Hair

> **Direction validée par Bruno le 15/12/2026** (voir `etat/glowworld.md` dans le dépôt `qg`) : palette ivoire et terracotta, titres en DM Serif Display, ambiance beauté chaleureuse, fin du sombre-néon. Maquette de référence : https://claude.ai/artifact/88phJ1zYyEKjwfz1ByQYZb
>
> Mise à jour : maquette d'accueil v3 (https://claude.ai/artifact/TYtmXUvV7TnBbmmYd59bxX), polices DM Serif Display + Inter, jetons dans `src/index.css`.

## Overview
**Creative North Star : « L'Atelier Ivoire »**

Glowworld Hair ressemble à un salon de coiffure chaleureux, pas à une boutique tech. Fond ivoire, accents terracotta, textes brun cacao, titres en serif élégant. L'ambiance est douce, féminine et premium, tout en restant accessible : les prix vont de 12 à 45 €, avec un service client français et un quiz pour trouver son extension.

Les photos produits porteront l'émotion. En attendant celles de Bruno, des illustrations IA signalées comme telles sont permises ; sinon, l'emplacement reste vide. L'interface s'efface derrière elles : peu d'effets, des animations avec retenue.

**Key Characteristics:**
- Fond ivoire (#F5F0EB), jamais de fond sombre en pleine page.
- Terracotta (#C4714A) pour l'action, cacao (#8B5E3C) pour le texte et les blocs foncés.
- Titres en DM Serif Display (poids 400 uniquement, jamais de gras forcé), texte en Inter.
- Coins doucement arrondis (8 à 16 px), pilules pour les badges.
- Mise en avant du quiz « Trouve ton extension » et du halo à 39,99 €.

## Colors
Une palette chaude de salon : ivoire, terracotta, sable et cacao.

### Primary
- **Terracotta** (#C4714A) : boutons d'action, badges, prix, liens actifs. Voile terracotta à 10-12 % pour les fonds de sélection.

### Secondary
- **Sable** (#D4B896) : fonds de sections secondaires, séparateurs, éléments décoratifs. Jamais en couleur de texte (contraste de 1,7:1 sur l'ivoire).

### Neutral
- **Ivoire** (#F5F0EB) : fond de page ; texte clair sur les blocs cacao et terracotta.
- **Blanc rosé** (#FDF7F3) et **Blanc** (#FFFFFF) : cartes produits, options du quiz.
- **Cacao** (#8B5E3C) : texte principal (4,9:1 sur l'ivoire), pied de page, bouton foncé.
- **Cacao profond** (#5A4035) : texte de la page (couleur du `body`) et des titres.
- **Terracotta foncé** (#9C4F2B) : boutons principaux et prix quand le texte est petit (meilleur contraste que le terracotta).
- **Ligne** (#D9C6AD) : filets et séparateurs sur ivoire.
- Les jetons sont définis dans `src/index.css` (`--ivory`, `--blush`, `--sand`, `--terracotta`, `--terra-ink`, `--cacao`, `--cacao-deep`, `--line`, `--serif`, `--sans`).
- Ivoire translucide (80 %, 60 %, 20 %) : textes et filets sur fond cacao.

**The Warm Only Rule.** Pas de noir, pas de bleu, pas de néon. Toute couleur vient de cette palette.

**The Readable Button Rule.** L'ivoire sur terracotta n'atteint que 3,2:1, assez pour un gros texte mais pas pour un texte de 16 px. Sur un bouton terracotta, mettre le libellé en 1,2 rem gras ou plus ; pour un libellé plus petit, utiliser le bouton cacao (4,9:1).

## Typography
**Titres :** DM Serif Display (400 et italique, Google Fonts, `display=swap`), fallback Georgia. Un seul poids : `font-weight: 400` et `font-synthesis: none` sur tous les titres serif.
**Texte :** Inter (400, 600), fallback ui-sans-serif, system-ui.

### Hierarchy
- **Display** (DM Serif 400, clamp(2.2rem, 7vw, 4.5rem)) : titre principal de l'accueil.
- **Headline** (DM Serif 400, clamp(1.4rem, 4vw, 2.8rem)) : titres de sections.
- **Title** (DM Serif 400, 1,2 à 1,6 rem) : titres de cartes, logo, étapes.
- **Body** (Inter 400, 1 rem) : texte courant.
- **Small** (Inter 400, 0,8 à 0,9 rem) : métadonnées, liens du pied de page.
- **Button** (Inter 600, 1 à 1,05 rem, +0,02em) : libellés de boutons.
- **Badge** (Inter 700, 0,65 à 0,7 rem) : étiquettes « Best-seller », compteur du panier.

## Layout
- Conteneurs centrés : 1200 px (pages), 1100 px (sections), 900 px (texte), 560-600 px (quiz, formulaires).
- Marges latérales de 16 px sur mobile.
- Sections espacées de 64 à 80 px verticalement.
- Mobile d'abord : les tailles de titres passent par `clamp()`.

## Elevation & Depth
Relief discret : la hiérarchie passe par les fonds (ivoire → blanc → cacao), pas par les ombres. **Glow A, lueur douce limitée au halo** : un dégradé radial terracotta (38 % → 0 %) derrière la photo du halo, nulle part ailleurs.

## Shapes
- 8 px : boutons, champs.
- 12 px : cartes produits, options du quiz.
- 16 px : grands blocs.
- 4 px : petites étiquettes.
- Pilule (99 px) : badges, compteur du panier.
- Cercle : pastilles numérotées des étapes, avatars.

## Components

### Bouton principal
Aplat terracotta, texte ivoire en Inter 600, rayon 8 px, padding 14 × 32 px (16 × 40 px pour l'appel principal de l'accueil).

### Bouton foncé
Même gabarit en cacao, texte ivoire.

### Carte produit
Fond blanc, rayon 12 px, emplacement photo en haut, nom en DM Serif Display, prix en terracotta, badge pilule éventuel.

### Matière : pastille et filtre
Pastille « Synthétique » / « Naturel Remy » (`MaterialBadge`) : même style pour les deux (fond ivoire, filet terracotta, texte `--terra-ink`, pilule), au-dessus du nom sur les cartes et le résultat du quiz. Filtre « Matière » au-dessus des catégories, combinable avec elles : pilules de 44 px min, `aria-pressed`, choix actif en `--terra-ink` sur blanc.

### Quiz « Trouve ton extension »
Une question à la fois, options en cartes blanches (rayon 12 px, padding 14 × 20 px) ; option choisie en graisse 600 sur voile terracotta.

### Bandeau d'offres (`UrgencyBanner`)
Bloc cacao (#8B5E3C), texte ivoire en 1 rem minimum (ivoire sur cacao : 4,9:1), tout en haut du site. Ligne 1 : livraison offerte. Ligne 2 : offre de bienvenue et bouton « copier le code » (bordure en tirets, zone tactile de 44 px minimum, repli « Copiez-le à la main » si le presse-papiers est refusé).

### Offres : constante unique
Les montants vivent seulement dans `src/config/offers.ts` (`OFFER` : seuil de livraison offerte, frais de port, jours de remboursement, pourcentage et code de bienvenue), **provisoires, à confirmer par Bruno**. Les textes (`src/i18n/translations.ts`) utilisent `{amount}`, `{days}`, `{percent}`, `{code}`, `{count}`, remplacés par le code avec une espace insécable (« 35 € », « -10 % », « 30 jours »; en anglais « €35 »). Ne jamais écrire un montant en dur ailleurs.

### Héros d'accueil (`HomePage`, classes `.home-*`)
Colonne alignée à gauche (480 px max, marges 16 px). Titre DM Serif, seconde partie en italique `--terra-ink`. Bouton vers le quiz en `--terra-ink`, texte `--white`, rayon 2 px, 56 px min ; lien souligné vers le catalogue. Photo 4/5 avec légende visible, décalée à droite sur mobile, angles droits, sans lueur ni zoom. À partir de 900 px : texte et photo en 2 colonnes, conteneur 1100 px.

### Engagements (« Nos engagements »)
Liste sans cartes : filet haut 2 px `--cacao-deep`, séparateurs `--line`, icônes au trait `--terra-ink`. La 2e ligne est décalée de 20 px sur mobile ; 3 colonnes à partir de 900 px. La mention « montants provisoires » n'apparaît qu'en développement.

### Menu mobile (burger)
Bouton de 44 px (`aria-expanded`, `aria-controls`, libellé qui passe de « Ouvrir » à « Fermer le menu »). Menu pleine largeur sous la barre, fond blanc rosé, liens de 52 px minimum en DM Serif Display 1,5 rem. Se ferme au clic sur un lien, à Échap et au changement de page.

### Tiroir panier
Panneau droit ivoire (440 px, pleine largeur sous 480 px), voile cacao 50 %, progression terracotta foncé vers la livraison offerte, lignes filetées, bouton payer terracotta foncé rayon 2 px, erreur en bloc dans le tiroir (jamais d'alert). Récapitulatif Sous-total, Livraison (montant ou « Offerte »), Total, puis note sur la remise ; aucune remise calculée.

### Pied de page
Bloc cacao, texte ivoire à 80 %, liens en 0,875 rem.

## Do's and Don'ts

### Do:
- **Do** suivre la maquette de référence validée par Bruno.
- **Do** garder le fond ivoire et le texte cacao.
- **Do** composer les titres en DM Serif Display, poids 400.
- **Do** laisser des emplacements photo vides (avec un libellé) quand il n'y a ni vraie photo ni illustration signalée.
- **Do** signaler chaque illustration IA par une mention visible (« Image d'illustration (IA) », traduite).
- **Do** passer par les jetons de `src/index.css` plutôt que de recopier les codes couleur.

### Don't:
- **Don't** reprendre quoi que ce soit de l'ancien univers : fond nuit, néon cyan, bleu de France, Bebas Neue, Playfair Display, mascottes, foot.
- **Don't** utiliser le sable comme couleur de texte.
- **Don't** mettre un libellé de moins de 1,2 rem en ivoire sur terracotta.
- **Don't** inventer d'avis clients ou de chiffres, ni présenter une illustration IA comme une vraie photo : emplacements et `[À COMPLÉTER]`.
- **Don't** multiplier les animations : la retenue fait partie du style.
