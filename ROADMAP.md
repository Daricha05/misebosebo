# ROADMAP — Discover Fitovinagny

Développement par jalons, chacun avec un point de validation avant de passer au suivant.
Les prompts Claude Code correspondants sont dans `PROMPTS/`.

## M0 — Socle back-office ✅ (livré)
- Next.js 16 + Payload 3.96 + PostgreSQL, admin en français
- Modèle de contenu complet : pages par blocs (16 blocs), actualités, annuaire à champs conditionnels, événements + programme, artistes, partenaires, demandes, médiathèque
- Globals : réglages, en-tête, pied de page, **libellés d'interface** (tous les petits textes)
- Multilingue FR / EN / MG avec repli sur le français
- Rôles admin / éditeur / contributeur, brouillons, versions, Live Preview
- **Édition directe sur le site** (barre d'admin, mode édition, sauvegarde en ligne des textes)
- Services SA / SM / ST, formulaires de contact / réservation enregistrés en base
- Seed reprenant la maquette (fiches marquées « Démo »)

**Validation M0** : `npm run dev` → `/admin` (connexion), `npm run seed`, modifier un titre en ligne sur `/fr`, vérifier qu'il change en FR mais pas en EN ; un contributeur ne peut pas publier.

## M1 — Finitions de l'intégration (≈ 1 semaine)
- Recherche globale (plugin `@payloadcms/plugin-search`) + overlay de recherche (`/` au clavier)
- « Mon voyage » : favoris (localStorage), page de préparation, partage par lien
- Lightbox des galeries, carrousels avec boutons précédent/suivant
- Accessibilité (focus, contrastes, `prefers-reduced-motion`), test mobile 360 px
- Page 404 / 500 traduites (textes dans `ui-labels`)

**Validation M1** : Lighthouse mobile ≥ 90 (perf, a11y, SEO) sur l'accueil et une fiche ; parcours complet au clavier.

## M2 — Annuaire réel & contributions (≈ 1–2 semaines)
- Formulaire public « Proposer mon établissement » → collection `Submissions` → validation par un éditeur → création de la fiche
- Champ admin « position sur la carte » (sélection sur Mapbox) pour saisir des coordonnées vérifiées
- Import CSV des fiches (script `payload run`)
- Taxonomies éditables (déplacer `src/i18n/dict.ts` vers une collection)

**Validation M2** : 10 vraies fiches saisies par l'équipe, visibles sur la carte, sans badge « Démo ».

## M3 — Carte avancée (≈ 1 semaine)
- Clusters, filtres synchronisés avec la liste, recherche dans la zone visible, lien « Itinéraire »
- Mode hors-ligne léger (cache des fiches consultées) pour les zones à faible réseau

## M4 — Actualités, SEO & newsletter (≈ 1 semaine)
- `@payloadcms/plugin-seo`, sitemap multilingue, `hreflang`, OpenGraph par fiche
- Inscription newsletter via `BrevoST`, envoi des nouvelles actualités
- Planification de publication (`schedulePublish`)

## M5 — Festival (selon calendrier des organisateurs)
- Programme réel jour par jour, fiches artistes, partenaires avec logos
- Option : billetterie / dons via un agrégateur Mobile Money (MVola, Orange Money, Airtel Money)

## M6 — Mise en production
- Migrations Payload versionnées, stockage des médias S3 / R2 (`@payloadcms/storage-s3`)
- E-mails transactionnels (`@payloadcms/email-nodemailer` ou Resend)
- Hébergement Docker (VPS) ou Vercel + Postgres managé, sauvegardes quotidiennes, monitoring
  → retenu : Vercel + Supabase (Postgres + Storage), voir `docs/DEPLOIEMENT.md`
- Cache : passer les pages publiques en ISR avec revalidation sur publication

## M7 — Qualité & passation
- Tests d'intégration (Vitest) sur les SA, tests e2e (Playwright) : connexion, édition en ligne, formulaire
- Guide de l'éditeur (FR / MG) avec captures, session de formation des organisateurs
