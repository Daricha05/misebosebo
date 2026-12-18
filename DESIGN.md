---
name: MISEBOSEBO · Discover Fitovinagny
description: Portail touristique et culturel du Sud-Est de Madagascar, porté par le Festival Misebosebo.
colors:
  terracotta: "#B94E35"
  terracotta-deep: "#A3412B"
  sun: "#E69A3A"
  sun-bright: "#F0AA4F"
  sun-glow: "#F3C98B"
  forest: "#245B46"
  forest-deep: "#173C30"
  ink: "#171916"
  paper: "#FCFAF5"
  sand: "#F3EBDD"
  card: "#FFFFFF"
  mute: "#5E584F"
  line: "#E4DACB"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(36px, 4.6vw, 66px)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.012em"
  display-accent:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1em"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(32px, 4.4vw, 56px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  body:
    fontFamily: "DM Sans, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.14em"
  button:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  gutter: "max(5vw, 16px)"
  gutter-header: "max(3vw, 16px)"
  band: "clamp(64px, 8vw, 120px)"
  container: "1240px"
  grid-gap: "clamp(14px, 1.6vw, 24px)"
  head-gap: "18px 64px"
  card-pad: "18px 20px 20px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-deep}"
  button-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  button-sun-hover:
    backgroundColor: "{colors.sun-bright}"
  button-green:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "50px"
  button-green-hover:
    backgroundColor: "{colors.forest-deep}"
  button-soft:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "50px"
  chip:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "42px"
  chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "18px 20px 20px"
  category-tile:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
  demo-badge:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.terracotta}"
    rounded: "{rounded.pill}"
    padding: "4px 9px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
---

# Design System: MISEBOSEBO · Discover Fitovinagny

## Overview

**Creative North Star: "Le Carnet du Sud-Est"**

Le site se lit comme un carnet de voyage tenu par quelqu'un qui vit dans la région. La photographie occupe toute la largeur et donne le lieu ; un fondu vert forêt monte de la gauche et porte le texte. Les titres en Playfair Display parlent avec la voix d'un éditorial : grands, serrés, en un seul bloc. Le reste de la page s'efface sur un papier blanc cassé et des aplats de sable, pour que l'image et le texte gardent le premier plan. La référence visuelle est la maquette du client (`maquette/Misebosebo, l’âme de Fitovinagny.png`).

La palette vient de la région elle-même : vert de forêt (dominant dans les bandes, le hero et le pied de page), sable, terre cuite, et le soleil orange réservé aux actions. La côte, les cocotiers et l'océan font partie de l'identité ; c'est leur traitement qui reste sobre. Les surfaces sont posées, presque plates. La profondeur vient des photos et de leurs voiles, jamais d'effets d'interface. Le ton est chaleureux et accueillant, sans démonstration.

Ce que le site refuse : le look SaaS ou startup (dégradés violet-bleu, cartes dans des cartes, icônes dans des carrés arrondis, Inter partout), le luxe froid (noir et or, vide distant, ton de palace) et les typographies « tropicales » de fantaisie.

**Key Characteristics:**
- Photographie plein cadre avec fondu vert forêt depuis la gauche, texte crème posé dessus.
- Titres serif éditoriaux en un seul bloc, sans accent italique.
- Logo : le médaillon illustré du client (réglage « Logo » du back-office).
- Palette terre / forêt / sable / soleil, pas de couleur hors de la région.
- Surfaces tonales et ombres à peine visibles ; la photo porte la profondeur.
- Boutons et puces en pilule, cartes et tuiles aux coins légèrement arrondis (6px).
- Mode sombre natif via `light-dark()`, sur les mêmes rôles de couleur.

## Colors

Une palette de matières locales : la terre cuite pour agir, le soleil pour signaler, la forêt pour les fonds profonds, le sable et le papier pour respirer.

### Primary
- **Terre cuite** (#B94E35) : couleur d'action principale (bouton par défaut), surtitres (`.kick`) et liens dans le texte, fond du thème de section `t-terracotta`. Au survol : **Terre cuite profonde** (#A3412B).

### Secondary
- **Soleil Misebosebo** (#E69A3A) : la couleur du logo. Bouton d'appel sur photo (`.btn.sun`), icônes du hero (repère de lieu, raccourcis), soulignement de navigation, anneau de focus, compteurs. Au survol : **Soleil vif** (#F0AA4F).
- **Or doux** (#F3C98B) : texte d'accent sur fond sombre uniquement (ligne italique du titre du hero, mention de lieu, surtitres sur photo).

### Tertiary
- **Vert forêt** (#245B46) : langue active, bouton vert, couleur de repère (`--gr`).
- **Forêt profonde** (#173C30) : fond du thème `t-green`, teinte du fondu du hero, fond de repli sous les photos (hero, tuiles, cartes) pendant le chargement.

### Neutral
- **Papier** (#FCFAF5) : fond de page en mode clair ; texte sur photo.
- **Sable** (#F3EBDD) : fond du thème `t-sand`, puces, boutons doux, méta des cartes.
- **Carte** (#FFFFFF) : fond des cartes et des champs.
- **Encre** (#171916) : texte principal, fond du thème `t-dark` et du pied de page.
- **Texte secondaire** (#5E584F) : descriptions, notes, textes d'appui.
- **Filet** (#E4DACB) : bordures, séparateurs, bord des champs.

En mode sombre, les rôles neutres basculent par `light-dark()` : fond #141613, encre #F3EBDD, sable #22201B, carte #1D1F1B, texte secondaire #B8AE9E, filet #35312B, repère vert #8CC3A7, terre cuite de texte #E58A6D.

### Named Rules
**The Matières locales Rule.** Toute couleur d'interface nouvelle doit venir de la forêt, de la terre, du sable ou du soleil. Le bleu de la mer et du ciel n'existe que dans les photos ; pas de violet, pas de dégradé décoratif.

**The Or sur nuit Rule.** L'or doux (#F3C98B) ne s'utilise que sur un fond sombre ou sur une photo voilée, jamais sur papier ou sable : il y perd tout contraste.

## Typography

**Display Font:** Playfair Display (repli Georgia, Times New Roman). Serif éditoriale à fort contraste, utilisée en 600 à 800, avec une italique pour l'accent.
**Body Font:** DM Sans (repli system-ui). Sans-serif claire et chaleureuse, en 400, 500 et 700.

Les deux familles sont chargées depuis Google Fonts avec `display=swap`, limitées aux graisses réellement utilisées (contrainte de réseau faible).

### Hierarchy
- **Display** (800, clamp(36px, 4.6vw, 66px), interligne 1.06, -0.012em, `text-wrap: pretty`) : titre du hero de l'accueil, colonne de 760px au plus.
- **Display accent** (Playfair 700, droit, même taille, crème) : la signature (« L'âme du Sud-Est de Madagascar ») continue le titre à la ligne, sans italique ni couleur.
- **Headline** (700, clamp(32px, 4.4vw, 56px), 1.06, -0.01em) : titres de section (`h2`) ; les bandeaux de pages intérieures montent à clamp(40px, 6vw, 80px), limités à 16ch.
- **Title** (700, 23px) : titres de cartes ; tuiles de catégorie en clamp(24px, 2.3vw, 32px).
- **Lead** (400, clamp(17px, 1.5vw, 20px), 46 à 52ch) : chapô du hero et des bandeaux.
- **Body** (400, 16.5px, 1.6) : texte courant ; textes longs (`.prose`) à 17.5px sur 70ch.
- **Label** (700, 13px, 0.14em, capitales) : surtitres (`.kick`), mention de lieu ; les boutons utilisent 14px, 0.06em, capitales.

### Named Rules
**The Une seule voix serif Rule.** Playfair porte les titres, DM Sans porte tout le reste. Pas de troisième famille, pas de serif dans les boutons ou les champs.

## Layout

- **Bandes** : chaque section est une bande pleine largeur (`.band`) avec un padding vertical de clamp(64px, 8vw, 120px) et des marges latérales de max(5vw, 16px). Le contenu est centré dans un conteneur de 1240px (`.in`).
- **En-tête et hero** : l'en-tête fixe (72px de haut) utilise une marge de max(3vw, 16px). Le contenu des bandeaux (hero et pages intérieures) reprend exactement cette marge pour s'aligner sur le logo. Le hero mesure clamp(600px, 88svh, 860px), contenu centré verticalement dans une colonne de 760px au plus ; la barre de raccourcis occupe toute la largeur en bas.
- **En-tête de section** (`.head`) : grille à deux colonnes 1.35fr / 1fr, titre à gauche, chapô à droite aligné en bas, écart 18px / 64px ; une seule colonne sous 760px.
- **Grilles de cartes** : `auto-fill` avec minimum 290px (240px dans certains blocs), écart clamp(14px, 1.6vw, 24px).
- **Colonne commune** : en-tête, hero et sections s'alignent sur la même colonne de 1240px (marge = max(5vw, (largeur − 1240px) / 2)).
- **Points de rupture observés** : 1060px (menu burger), 960 / 900 / 860px (grilles à 2 colonnes, détail en 1 colonne), 760px (barre de navigation basse sur mobile, en-têtes en 1 colonne), 560 / 520px (1 colonne), 420 / 380px (ajustements fins).
- **Mobile** : une barre de navigation basse à 5 entrées apparaît sous 760px ; les éléments fixes remontent pour ne pas la recouvrir.

## Elevation & Depth

Posé, presque plat. Les surfaces se distinguent par leur ton (papier, sable, carte blanche, thèmes de section) plutôt que par l'ombre. La vraie profondeur vient des photos et de leurs voiles : fondu vert forêt depuis la gauche dans le hero (0.94 → 0 entre 0 et 75 % de la largeur ; étendu jusqu'au bord sous 1180px ; voile vertical pleine largeur sous 760px), voiles sombres en haut et en bas, et une ombre de texte très douce (0 1px 20px rgba(10,28,22,.35)) pour que le texte crème atteigne 4.5:1 partout.

**Shadow Vocabulary**
- **Carte au repos** (`0 1px 0 var(--line), 0 10px 30px -18px rgba(23,25,22,.35)`) : un filet et une ombre ambiante très diffuse.
- **Carte au survol** (`0 1px 0 var(--line), 0 18px 40px -20px rgba(23,25,22,.45)`) : avec une montée de 4px.
- **Élément flottant** (`0 6px 18px rgba(23,25,22,.18)` à `0 8px 24px rgba(23,25,22,.25)`) : bouton retour en haut, marqueurs, popovers.
- **Badge Démo** (`0 1px 3px rgba(0,0,0,.15)`).
- **Contours intérieurs** (`inset 0 0 0 1.5px currentColor`) : bouton fantôme, sélecteur de langue ; jamais de bordure qui décale la mise en page.

### Named Rules
**The Photo porte la profondeur Rule.** Aucune ombre forte sur une surface d'interface. Si une section manque de relief, on ajoute une photo ou un changement de ton de fond, pas une ombre.

## Shapes

- **Coins** : 6px pour les cartes, tuiles, champs et images (rayon dominant) ; 8px pour les panneaux et la carte ; 4px pour les petites images de contenu.
- **Pilule** (999px) : boutons, puces, badges, sélecteur de langue.
- **Cercle** : boutons-icônes (46px), flèche des tuiles, retour en haut.
- **Filets** : 1px couleur filet ; le séparateur sur photo est un filet crème à 25 % d'opacité.
- Le contraste entre pilules (actions) et rectangles doucement arrondis (contenus) est le langage de forme du site.

## Components

### Buttons
Pilules affirmées, en capitales espacées, qui montent légèrement au survol.
- **Forme** : hauteur 50px (petit : 42px), padding 0 24px (petit : 0 16px), rayon pilule, texte 14px 700 en capitales à 0.06em, icône flèche à 10px d'écart.
- **Variantes** : terre cuite (par défaut), soleil (sur photo, texte encre), vert, fantôme (contour intérieur 1.5px de la couleur du texte, fond 10 % au survol), doux (sable, texte normal non capitalisé 15px 500).
- **États** : survol avec teinte plus profonde ou plus vive et montée de 2px (0.25s) ; focus avec anneau soleil 2px décalé de 3px.

### Chips
- **Forme** : 42px, padding 0 16px, pilule, fond sable, texte 14.5px 500 ; pastille de couleur de 10px pour les types sur la carte.
- **Actif** : fond encre, texte papier. Sur photo (raccourcis du hero) : fond crème à 14 % avec flou 8px, 26 % au survol.

### Cards
Une photo en 4/3, puis un corps blanc aéré ; la photo zoome doucement au survol.
- **Anatomie** : image 4/3 avec voile bas, sous-catégorie en capitales crème posée sur l'image, badge Démo en haut à gauche ; corps à padding 18px 20px 20px, titre Playfair 23px, lieu et description en texte secondaire 14 à 15px, méta en mini-pilules sable 13px, pied de carte aligné en bas.
- **Survol** : montée de 4px, ombre de survol, image à l'échelle 1.05 (1.4s, cubic-bezier(.2,.7,.2,1)).

### Category Tiles (« Explorer la région »)
D'après la maquette : tuiles photo larges et basses (clamp(170px, 14.5vw, 210px) ; 150px sur mobile), rayon 8px, fond forêt profonde, en grille de 3 colonnes (2 sous 900px, 1 sous 560px). Voile sombre depuis le bas. Titre en DM Sans 700 (17 à 19px, crème), description sur une ligne (13.5px, coupée), flèche dans un cercle de 38px à contour crème qui se remplit de soleil et glisse de 4px au survol ; la photo zoome à 1.05.
En-tête de section centré (`.headc`) : sur-titre, titre en vert forêt encadré de deux traits soleil (retirés sous 560px), introduction centrée.

### Variante « décor » (blocs Catégories et Fiches avec « Image de fond »)
D'après les maquettes « Explorer la région de Fitovinagny » et « Les lieux à ne pas manquer ». Le décor commun (`maquette/Bannière tropicale brumeuse et élégante.png`, palmes, hibiscus, collines brumeuses, vague verte en bas) couvre la section, avec un voile papier en haut ; la section reste en schéma clair même en mode sombre (`.scenic`). Au-delà de 2200px, le décor ne grandit plus : il reste centré et se fond dans le papier sur les côtés. **Un seul décor par page** : deux sections décorées à la suite répètent la même scène. Le décor est une image de fond CSS (variable `--bg` posée sur la section, dessinée par `::before`, voile par `::after`) : pas de chargement différé ni de décodage à surveiller.
- **Décor sombre** (`.scenic.dk`, thème vert ou noir + image) : « Bannière botanique vert forêt » posée en bas sur toute la largeur, le reste de la section prend sa couleur (#013922). Titre crème sans coup de pinceau, bouton soleil entre deux filets crème. Utilisé pour « Vivez des expériences uniques ».
- **Mosaïque** (`.xgrid`) : grande tuile 2 × 2 + quatre tuiles, rayon 14px, durée précédée d'une horloge soleil, flèche cerclée qui passe au soleil, photo qui zoome au survol. Sur-titre vert forêt précédé d'une feuille et suivi d'un filet ; titre vert profond 36 à 64px.
- **Catégories** (`.split`) : deux colonnes 4/8. À gauche, titre, introduction, liste des catégories en pastilles blanches translucides (54px, icône verte, chevron ; vert forêt au survol, qui encadre de soleil la tuile correspondante), bouton terre cuite. À droite, tuiles 3 × 2 de 200 à 270px, rayon 14px, icône devant le titre. Sous 1240px : une colonne, liste masquée (les tuiles suffisent).
- **Fiches** (`.lst2`, tout bloc en carrousel, avec ou sans décor) : titre souligné d'un coup de pinceau soleil, introduction séparée par un filet soleil vertical. Carrousel de 4 cartes visibles (3 sous 1100px, 2 sous 820px), flèches blanches rondes posées sur les bords, cachées en butée. Cartes rayon 14px, lien « Voir la fiche » souligné de soleil avec flèche dans un rond vert pâle (soleil au survol). Bouton vert profond centré entre deux filets.

### Bandeau double (« Goûtez la région » + « Où séjourner ? »)
D'après la maquette générale. Bloc `duo` : un ou deux panneaux sable côte à côte (rayon 16px), chacun avec une colonne de texte (titre Playfair 24 à 30px, texte 14.5px, bouton pilule crème cerclé de soleil, casse normale) et une frise de photos (rayon 10px, écart 6px, légende crème en bas). La largeur des panneaux suit le nombre de photos. Sans photo, une vignette couleur terre (terre cuite, ocre, forêt, brun, rouge litchi) avec l'icône choisie remplace la photo en attendant. Sous 1100px les panneaux s'empilent ; sous 640px le texte passe au-dessus et la frise défile à l'horizontale (vignettes de 132px).

### Événement à la une (festival) et compte à rebours
D'après la maquette générale. Fond vert forêt (thème « Vert profond »). La première image occupe la moitié gauche en fondu vers la droite (vers le bas sous 900px), les deux suivantes en vignettes « tirages » inclinées en bas à gauche (masquées sous 900px). Colonne de droite : sur-titre soleil, titre crème 36 à 60px, pastilles date (fond sable doré, icône calendrier) et lieu (contour crème, repère), chapô, compte à rebours, lignes d'information, bouton soleil.
**Compte à rebours** (`Countdown`, client) : jusqu'à la date de début de l'événement ; quatre cases (rayon 12px, voile crème 6 %, chiffres Playfair 800 tabulaires, unités en capitales vert pâle), précédées d'un titre soleil avec un point. Pendant l'événement, message « en cours » avec un point qui pulse (immobile si mouvement réduit) ; après la date de fin, plus rien. Avant le montage côté navigateur : des tirets (pas d'écart d'hydratation). Titre et message : champs du bloc ; unités : libellés `countdownDays/Hours/Minutes/Seconds`.

### Dernières actualités + encart newsletter
D'après la maquette générale. Une rangée : titre à gauche (230px : sur-titre, titre 30 à 40px, phrase, bouton pilule sable cerclé de soleil), trois cartes compactes (rayon 12px, photo 16/10, date 12.5px, titre DM Sans 16px sur deux lignes, « Lire la suite » vert), encart newsletter à droite (270px, sable, rayon 14px, centré : enveloppe terre cuite, titre Playfair 22px, texte, champ e-mail avec bouton rond vert flèche dans le champ, mention 12px, feuille en filigrane). Sous 1180px : une colonne (titre, cartes, encart de 560px max) ; sous 900px les cartes passent à une colonne. L'encart est l'option « Encart newsletter » du bloc Actualités (même inscription double opt-in que le bloc « Inscription newsletter »).

### Cartes à icônes (« Préparer son voyage », « Voyager avec respect »)
D'après la maquette générale. Une rangée : titre à gauche (230px, mêmes styles que les Actualités), cartes blanches à droite (rayon 12px, 136px de haut au moins, grille auto de 150px minimum) : icône vert forêt de 30px centrée, intitulé DM Sans 15.5px 600, texte facultatif 13.5px ; flèche verte en bas à droite quand la carte est un lien (terre cuite et glissement au survol). Sous 1000px le titre passe au-dessus ; sous 420px deux colonnes, la dernière carte impaire en pleine largeur.

### Appel final (bloc « cta »)
Absent de la maquette : traité comme le pendant du hero. Bandeau photo de 380 à 540px de haut (au lieu de 80 % de l'écran), fondu vert forêt depuis la gauche (depuis le bas sous 760px), texte aligné à gauche sur la colonne commune (640px max), titre 36 à 62px comme le hero, boutons alignés à gauche.

### Pied de page (maquette « Pied de page tropical »)
Fond vert forêt #03361F avec le paysage côtier du réglage « Image de fond » du pied de page (cover, ancré en bas à droite) et un voile qui assombrit la gauche. Trois zones sur la colonne commune, sans filet de séparation : marque (logo 64 à 88px, nom en serif, devise en italique vert tendre #B9DE7C, présentation 16px, réseaux en pastilles rondes de 46px) | colonnes de liens | encart « Restez informé ». Titres de colonne en DM Sans 700 de 17 à 20px avec une icône vert lime #8CCB4E (champ « Icône du titre ») et un trait lime de 48px dessous ; liens 16px sans chevron, vert tendre au survol. Newsletter : champ pilule translucide, bouton rond lime de 48px. Barre basse posée sur la vague de l'image : copyright | drapeau malgache en CSS + « mention d'origine », liens légaux à droite (pages « Mentions légales », « Politique de confidentialité », « Conditions d’utilisation ») séparés par des filets. Sous 1100px, l'image passe sous le contenu (460px de haut, 360px sous 700px) avec un fondu vers le haut, et les colonnes de liens passent sous la marque et la newsletter.

### Page Culture : rangées éditoriales, galerie, bandeau de page
- Bandeau de page : sur-titre en capitales espacées (13px, .16em) couleur soleil clair #F3C98B, précédé d'un trait soleil de 28px, comme l'accueil.
- Rangées éditoriales (à partir de 4 rangées) : sommaire en pilule translucide, collant sous l'en-tête (122px, 84px sur mobile), puces numérotées en serif sur fond sable, défilement horizontal sur mobile ; ancres #chapitre-1, #chapitre-2…
- Chaque rangée : grille 7/5 (inversée une sur deux), photo en épreuve (cadre papier 8px, inclinaison ±1,2°, redressée au survol) posée sur un aplat sable décalé ; numéro 01, 02… en serif 800 de 44 à 68px couleur soleil, suivi d'un filet ; titre 28 à 44px ; texte 16 à 18px, 46ch. Une rangée sans image passe sur une colonne de 760px.
- Galerie (tous les blocs « Galerie ») : remplit la largeur (colonnes de 220px minimum, 2 colonnes sous 560px), photos 4/5 en épreuves (cadre 7px), inclinées de -1,5° et +1,5° en alternance, redressées et soulevées au survol.

### Retour en haut
Pastille ronde fixe de 56px (48px sur mobile, au-dessus de la barre d'accès rapide) en bas à droite : dégradé vert forêt, halo clair de 3px, anneau lime qui indique la progression de lecture, flèche qui monte de 3px au survol. Apparaît après 80 % d'un écran de défilement (fondu et léger rebond), défilement doux sauf si « réduire les animations » est actif. Libellé : ui-labels « backToTop ».

### Signature : Bienvenue (« Texte + image »)
Collage de deux photos tirées comme des épreuves : la principale (4/3) avec un cadre papier de 8px, inclinée de -2° ; la secondaire (champ « Image secondaire », 46 % de large) posée en bas à droite, cadre de 6px, inclinée de +3°, avec l'ombre de carte au survol. Sur-titre en vert forêt précédé d'un trait soleil de 28px, en casse normale. Titre 30 à 46px. Repères (« facts ») séparés du texte par un filet : icône soleil de 26px (champ « Icône », facultatif), titre DM Sans 700 15.5px, texte secondaire 13.5px.

### Inputs
Champs pleine largeur, 16px (pas de zoom iOS), padding 12px 14px, filet 1px, rayon 6px, fond carte. Recherche : pilule de 50px (58px dans l'overlay) avec icône à gauche.

### Navigation
- **En-tête** : barre flottante arrondie (rayon 18px, marges de 10px), fond forêt profonde translucide à 60 % flouté (12px) sur le hero, opaque à 94 % avec ombre au défilement ; texte crème partout. Médaillon du logo (48px, image du réglage « Logo », repli : soleil dessiné) + MISEBOSEBO en Playfair 19px 800 et « Discover Fitovinagny » en capitales 10.5px.
- **Menu court** (Header › Menu principal) : 4 entrées au plus visibles. Une entrée avec icône n'affiche que l'icône (libellé lu par les lecteurs d'écran) ; une entrée avec « Sous-liens » devient un menu déroulant (chevron qui pivote, ouverture au survol ou au clic, fermeture par Échap / clic extérieur). Liens 15px 500, page active soulignée d'un trait vert clair (#8CC3A7) de 2px. Panneau déroulant : forêt à 97 %, rayon 14px, liens 15px avec icône soleil, survol en voile crème 8 %.
- **Outils** : sélecteur FR / EN / MG encadré de deux filets verticaux (langue active en pastille vert forêt), puis outils ronds de 46px (recherche, voyage, carte).
- **Mobile** : menu burger sous 1060px ; panneau plein écran avec les entrées directes en Playfair et les groupes en sous-titre capitales + liens à icône sur 2 colonnes (1 sous 420px). Sous 560px la barre passe à 62px de haut, marges de 8px. Barre basse à 5 entrées sous 760px.

### Signature : Hero
D'après la maquette du client. Panorama côtier plein cadre, fondu vert forêt depuis la gauche. Colonne de texte : mention de lieu en capitales crème précédée d'un repère soleil, titre display en un bloc (titre + signature), chapô, deux boutons (soleil + fantôme). En bas, une barre de raccourcis pleine largeur (fond forêt translucide à 66 %, filet crème en haut, liens de 66px avec icône soleil, séparateurs verticaux de 1px), masquée sous 760px où la barre de navigation basse prend le relais. Sous 520px, les boutons passent en pleine largeur. Image décorative (`alt=""`) ; apparition dans l'ordre de lecture (0 / .08 / .16 / .24s), le titre ne fait que glisser et reste visible dès le premier affichage.

### Badge Démo
Pilule papier, texte terre cuite 11.5px 700 en capitales, petite ombre ; toujours visible sur tout contenu `isDemo`.

## Do's and Don'ts

### Do:
- **Do** poser le texte sur photo en crème (#FCFAF5) sur le fondu vert forêt du hero, et vérifier 4.5:1 sur les zones claires (sable, ciel) à chaque taille d'écran.
- **Do** utiliser les thèmes de section existants (`t-sand`, `t-terracotta`, `t-green`, `t-dark`) pour rythmer une page, plutôt qu'une nouvelle couleur de fond.
- **Do** garder 6px de rayon pour les contenus et la pilule pour les actions.
- **Do** aligner le contenu des bandeaux sur la marge de l'en-tête (max(3vw, 16px)).
- **Do** réserver Playfair aux titres et garder DM Sans pour tout le reste.
- **Do** respecter `prefers-reduced-motion` : toutes les animations et transitions sont coupées.
- **Do** penser réseau faible : graisses de police limitées, images dimensionnées, aucun effet qui exige une bibliothèque lourde.

### Don't:
- **Don't** importer le look SaaS : dégradés violet-bleu, cartes dans des cartes, icônes dans des carrés arrondis, Inter partout.
- **Don't** tomber dans le luxe froid : noir et or, grands vides distants, ton de palace.
- **Don't** ajouter d'ombre plus forte que l'ombre de carte au survol (0 18px 40px -20px, 45 %).
- **Don't** utiliser l'or doux sur papier ou sur sable.
- **Don't** écrire de texte éditorial dans le code : tout texte visible vient du back-office.
