---
name: Glowworld Hair
description: Boutique française de clips et extensions capillaires, chaleureuse et premium, accessible (12-45 €).
colors:
  ivory: "#F5F0EB"
  blush-white: "#FDF7F3"
  white: "#FFFFFF"
  terracotta: "#C4714A"
  sand: "#D4B896"
  cocoa: "#8B5E3C"
  cocoa-deep: "#5A4035"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.2rem, 7vw, 4.5rem)"
    fontWeight: 700
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.4rem, 4vw, 2.8rem)"
    fontWeight: 700
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 700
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

> **Direction validée par Bruno le 15/12/2026** (voir `etat/glowworld.md` dans le dépôt `qg`) : palette ivoire et terracotta, titres en Playfair Display, ambiance beauté chaleureuse, fin du sombre-néon. Maquette de référence : https://claude.ai/artifact/88phJ1zYyEKjwfz1ByQYZb
>
> Valeurs relevées dans le code de la branche `claude/lucid-noether-1bjcia` (Navbar, accueil, quiz, catalogue, pied de page), en attente de fusion sur `main`. Tant que cette branche n'est pas fusionnée, `main` contient encore l'ancien univers sombre (bracelets LED) : **ne pas s'en inspirer**.

## Overview
**Creative North Star : « L'Atelier Ivoire »**

Glowworld Hair ressemble à un salon de coiffure chaleureux, pas à une boutique tech. Fond ivoire, accents terracotta, textes brun cacao, titres en serif élégant. L'ambiance est douce, féminine et premium, tout en restant accessible : les prix vont de 12 à 45 €, avec un service client français et un quiz pour trouver son extension.

Les photos produits porteront l'émotion. Tant que Bruno ne les a pas fournies, elles restent des emplacements vides. L'interface s'efface derrière elles : peu d'effets, des animations avec retenue.

**Key Characteristics:**
- Fond ivoire (#F5F0EB), jamais de fond sombre en pleine page.
- Terracotta (#C4714A) pour l'action, cacao (#8B5E3C) pour le texte et les blocs foncés.
- Titres en Playfair Display, texte en Inter.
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
- **Cacao profond** (#5A4035) : texte appuyé.
- Ivoire translucide (80 %, 60 %, 20 %) : textes et filets sur fond cacao.

**The Warm Only Rule.** Pas de noir, pas de bleu, pas de néon. Toute couleur vient de cette palette.

**The Readable Button Rule.** L'ivoire sur terracotta n'atteint que 3,2:1, assez pour un gros texte mais pas pour un texte de 16 px. Sur un bouton terracotta, mettre le libellé en 1,2 rem gras ou plus ; pour un libellé plus petit, utiliser le bouton cacao (4,9:1).

## Typography
**Titres :** Playfair Display (400, 600, 700, Google Fonts), fallback Georgia. Serif élégant, beauté et premium.
**Texte :** Inter, fallback ui-sans-serif, system-ui.

### Hierarchy
- **Display** (Playfair 700, clamp(2.2rem, 7vw, 4.5rem)) : titre principal de l'accueil.
- **Headline** (Playfair 700, clamp(1.4rem, 4vw, 2.8rem)) : titres de sections.
- **Title** (Playfair 700, 1,2 à 1,6 rem) : titres de cartes, logo, étapes.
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
Relief discret : la hiérarchie passe par les fonds (ivoire → blanc → cacao), pas par les ombres. Pas de halo, pas de lueur.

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
Fond blanc, rayon 12 px, emplacement photo en haut, nom en Playfair, prix en terracotta, badge pilule éventuel.

### Quiz « Trouve ton extension »
Une question à la fois, options en cartes blanches (rayon 12 px, padding 14 × 20 px) ; option choisie en graisse 600 sur voile terracotta.

### Pied de page
Bloc cacao, texte ivoire à 80 %, liens en 0,875 rem.

## Do's and Don'ts

### Do:
- **Do** suivre la maquette de référence validée par Bruno.
- **Do** garder le fond ivoire et le texte cacao.
- **Do** composer les titres en Playfair Display.
- **Do** laisser des emplacements photo vides (avec un libellé) tant que Bruno n'a pas fourni les vraies photos.
- **Do** passer `src/index.css` à la nouvelle palette : sur la branche en attente, il impose encore un fond #020617 et du texte blanc au `body`.

### Don't:
- **Don't** reprendre quoi que ce soit de l'ancien univers : fond nuit, néon cyan, bleu de France, Bebas Neue, mascottes, foot.
- **Don't** utiliser le sable comme couleur de texte.
- **Don't** mettre un libellé de moins de 1,2 rem en ivoire sur terracotta.
- **Don't** inventer de photos, d'avis clients ou de chiffres : emplacements et `[À COMPLÉTER]`.
- **Don't** multiplier les animations : la retenue fait partie du style.
