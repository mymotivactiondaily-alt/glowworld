---
name: GlowWorld 2026
description: Boutique en ligne nocturne et festive, aux couleurs de la France, sur fond de stade de nuit.
colors:
  night: "#020617"
  night-raised: "#0F172A"
  night-high: "#1E293B"
  france-blue: "#002395"
  france-blue-hover: "#1D4ED8"
  neon-cyan: "#00F2FF"
  white: "#FFFFFF"
  white-80: "rgba(255, 255, 255, 0.8)"
  white-70: "rgba(255, 255, 255, 0.7)"
  white-60: "rgba(255, 255, 255, 0.6)"
  glass: "rgba(255, 255, 255, 0.05)"
  glass-border: "rgba(255, 255, 255, 0.1)"
  slate-muted: "#64748B"
  success: "#22C55E"
  error: "#EF4444"
typography:
  display:
    fontFamily: "Bebas Neue, cursive"
    fontSize: "4.5rem"
    fontWeight: 900
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Bebas Neue, cursive"
    fontSize: "1.875rem"
    fontWeight: 900
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.05em"
  button:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 900
    letterSpacing: "0.1em"
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "64px"
  page-top: "128px"
components:
  button-primary:
    backgroundColor: "{colors.france-blue}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "16px 40px"
  button-primary-hover:
    backgroundColor: "{colors.france-blue-hover}"
  button-outline:
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "16px 40px"
  input:
    backgroundColor: "{colors.night-high}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  card-glass:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.3xl}"
  table-panel:
    backgroundColor: "{colors.night-raised}"
    rounded: "{rounded.3xl}"
    padding: "16px 24px"
  menu-item:
    textColor: "{colors.white-70}"
    rounded: "{rounded.xl}"
    padding: "8px 12px"
---

# Design System: GlowWorld 2026

> Généré depuis le code (`src/index.css`, `index.html`, `ShippingPage`, `UserMenu`, `CookieConsent`, `NotFoundPage`). Les valeurs du frontmatter font foi.
>
> **Site en refonte.** L'accueil, le catalogue, la fiche produit, la barre de navigation et le pied de page sont actuellement des coquilles vides (« Bientôt disponible »). Ce document décrit le langage visuel des pages encore en place. Il servira de base à la reconstruction, mais si la direction du site change, il faudra le réécrire (`/impeccable document`).

## Overview
**Creative North Star : « Le Stade de Nuit »**

GlowWorld se vit comme une tribune la nuit : fond presque noir, lumière qui surgit, titres en capitales condensées qui claquent comme un tifo. Le bleu de France est la couleur de l'appartenance, un cyan néon sert de lueur. Le reste est blanc, modulé en transparence, sur des panneaux de verre fumé.

L'énergie vient de la typographie (Bebas Neue italique en majuscules, très serrée) et de la lumière (lueurs néon). Les surfaces restent sobres, translucides et bordées d'un filet blanc à 10 %.

**Key Characteristics:**
- Fond nuit #020617 (slate-950) sur tout le site.
- Titres en Bebas Neue, italique, majuscules, serrés.
- Texte blanc modulé en opacité (80, 70, 60 %) pour la hiérarchie.
- Panneaux « verre » : blanc 5 % + bordure blanc 10 %, coins de 24 px.
- Bleu de France (#002395) comme couleur d'action ; cyan néon (#00F2FF) réservé aux lueurs.
- Boutons en pilule, majuscules, très espacés.

## Colors
Une nuit bleutée profonde, un bleu de France pour agir, un cyan électrique pour briller.

### Primary
- **Bleu de France** (#002395) : fond des boutons principaux, anneau de focus des champs, mots mis en avant dans les titres.
- **Bleu de France survol** (#1D4ED8, `blue-700`) : survol du bouton principal.

### Secondary
- **Cyan néon** (#00F2FF) : uniquement en lumière, via `.glow-text`, `.glow-border` et `.neon-button` (ombres à 20-60 % d'opacité). Jamais en aplat.

### Neutral
- **Nuit** (#020617) : fond de page.
- **Nuit relevée** (#0F172A, `slate-900`) : panneaux de tableau, blocs pleins.
- **Nuit haute** (#1E293B, `slate-800`) : fond des champs de saisie.
- **Blanc** et ses paliers : 100 % (titres, valeurs clés), 80 % (texte courant), 70 % (paragraphes d'introduction, items de menu), 60 % (texte secondaire).
- **Verre** (blanc 5 %) et **filet de verre** (blanc 10 %) : surfaces et bordures des panneaux.
- **Ardoise atténuée** (#64748B, `slate-500`) : placeholders, états vides.

### Système
- **Succès** (#22C55E) et **Erreur** (#EF4444), avec leur lueur à 40 % (`shadow-[0_0_30px_…]`).

**The Blue Is A Fill Rule.** Le bleu de France sur le fond nuit n'atteint que 1,6:1 de contraste : il est illisible en texte. Il s'emploie en aplat (boutons, badges, anneaux) avec du texte blanc dessus (12,5:1). Pour un mot à mettre en avant sur fond sombre, utiliser le blanc plein ou la lueur cyan.

**The Neon Is Light Rule.** Le cyan n'existe qu'en halo (text-shadow, box-shadow), jamais en fond ni en bordure pleine.

## Typography
**Display :** Bebas Neue (Google Fonts), fallback cursive. Condensée, toujours en italique et en majuscules, très serrée (`tracking-tighter`).
**Corps :** Inter 400 à 700 (Google Fonts), fallback ui-sans-serif / system-ui. Lissage antialiasé.

### Hierarchy
- **Display** (Bebas Neue 900, 3,75 rem → 4,5 rem dès `md`, italique, majuscules, interlettrage -0,05em) : titre de page.
- **Headline** (Bebas Neue 900, 1,5 à 1,875 rem, italique, majuscules) : titres de sections.
- **Lead** (Inter 400, 1,25 rem, interligne 1,625, blanc 70 %, largeur max 42 rem) : chapô sous le titre.
- **Body** (Inter 400-500, 1 rem, blanc 80 %) : texte courant.
- **Label** (Inter 700, 0,875 rem, majuscules, `tracking-wider`) : en-têtes de tableaux, étiquettes.
- **Button** (Inter 900, majuscules, `tracking-widest`) : libellés de boutons.

## Layout
- Pages en colonne centrée : `max-w-4xl` pour les pages de contenu, `max-w-3xl` pour les pages légales.
- Marge haute de 128 à 160 px (`pt-32` à `pt-40`) pour laisser la place à la barre de navigation fixe ; marge basse de 96 px.
- Marges latérales de 24 px (`px-6`).
- Sections espacées de 64 px (`mb-16`).
- Cellules de tableau : 16 × 24 px (`py-4 px-6`).

## Elevation & Depth
La profondeur vient de la **lumière**, pas des ombres portées.

**Shadow Vocabulary :**
- `.glow-text` : `0 0 10px rgba(0,242,255,0.5), 0 0 20px rgba(0,242,255,0.3)` — titres héroïques (ex. 404).
- `.glow-border` : `0 0 15px rgba(0,242,255,0.2)` — cartes mises en avant.
- `.neon-button` : `0 0 10px rgba(0,242,255,0.3)`, puis `0 0 20px rgba(0,242,255,0.6)` au survol, transition 300 ms `cubic-bezier(0.4,0,0.2,1)`.
- Lueurs d'état : `0 0 30px rgba(34,197,94,0.4)` (succès), `0 0 30px rgba(239,68,68,0.4)` (erreur).
- Panneaux pleins : `shadow-2xl` Tailwind.

Les panneaux se superposent par **tonalité** : nuit → verre (blanc 5 %) → survol (blanc 10 %).

## Shapes
- Panneaux et tableaux : 24 px (`rounded-3xl`), `overflow-hidden`.
- Cartes secondaires : 16 px (`rounded-2xl`).
- Items de menu : 12 px (`rounded-xl`).
- Champs : 8 px (`rounded-lg`).
- Boutons et badges : pilule (`rounded-full`).
- Bordures fines d'1 px en blanc 10 % (blanc 5 % pour les séparateurs internes).

## Components

### Bouton principal
Pilule bleu de France, texte blanc en Inter 900, majuscules, `tracking-widest`, padding 16 × 40 px. Survol : bleu #1D4ED8. Transition sur toutes les propriétés.

### Bouton contour
Même gabarit, fond transparent, bordure blanc 20 %. Survol : fond blanc 10 %.

### Champ de saisie
Fond nuit haute (#1E293B), bordure blanc 10 %, rayon 8 px, padding 12 × 16 px, texte blanc, placeholder ardoise. Focus : pas d'outline, anneau de 2 px bleu de France.

### Panneau tableau
Conteneur nuit relevée, bordure blanc 10 %, rayon 24 px, `shadow-2xl`. En-tête sur fond verre (blanc 5 %), libellés en majuscules gras. Lignes séparées par un filet blanc 5 %, survol en blanc 5 %.

### Item de menu (`UserMenu`)
Ligne pleine largeur, icône Lucide + libellé 14 px, blanc 70 % → blanc au survol, fond blanc 5 % au survol, rayon 12 px, padding 8 × 12 px.

### Icônes
Lucide React, 24 à 32 px, colorées en bleu de France ou en blanc selon le contexte.

## Do's and Don'ts

### Do:
- **Do** garder le fond nuit (#020617) sur toutes les pages.
- **Do** composer les titres en Bebas Neue, italique, majuscules, serrés.
- **Do** hiérarchiser le texte par opacité du blanc (100 / 80 / 70 / 60 %).
- **Do** construire les panneaux en verre : blanc 5 %, bordure blanc 10 %, rayon 24 px.
- **Do** déclarer les couleurs de marque dans un bloc `@theme` de `src/index.css` avant de les utiliser en classes : `text-france-blue`, `bg-france-blue` et `text-france-red` sont utilisées dans le code mais ne sont définies nulle part, elles ne produisent donc aucun style.

### Don't:
- **Don't** écrire du texte en bleu de France sur fond sombre (contraste 1,6:1).
- **Don't** utiliser le cyan néon en aplat ou en couleur de texte plein.
- **Don't** introduire de fond clair ou de section blanche.
- **Don't** utiliser d'ombres portées noires classiques pour créer du relief : la profondeur passe par la lumière et la transparence.
- **Don't** composer les titres en Inter ni en casse normale.
