# Prompt Claude Code — M1 Finitions de l'intégration

Lis CLAUDE.md et ROADMAP.md. Référence visuelle : docs/prototype/discover-fitovinagny/index.html (ouvre-le dans un navigateur).

Objectif : terminer l'intégration du front à partir de la maquette, sans casser l'édition en ligne.

1. Recherche globale
   - Ajoute `@payloadcms/plugin-search` (collections : listings, posts, pages, events ; champs localisés).
   - Crée `SearchSA` / `SearchSM` (convention SA/SM/ST) et une server action `search(q, locale)`.
   - Overlay de recherche client (ouverture par le bouton loupe et la touche `/`), résultats groupés, navigation clavier.
2. « Mon voyage » : favoris en localStorage (bouton cœur sur les cartes et les fiches), compteur dans l'en-tête, page `/[locale]/trip`.
3. Lightbox pour le bloc Galerie et la galerie des fiches ; boutons précédent/suivant pour les carrousels.
4. Tous les nouveaux textes passent par le global `ui-labels` (ajoute les clés dans src/globals/index.ts + traductions FR/EN/MG dans le seed).

Contraintes : ne modifie pas le schéma sans `npm run generate:types`, garde les chemins `<Editable path>` valides, teste à 360 px.
Point de validation : liste les fichiers modifiés, lance `npm run typecheck`, puis décris le test manuel à faire.
