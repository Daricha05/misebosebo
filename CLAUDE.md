# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## MISEBOSEBO · Discover Fitovinagny

Portail touristique et culturel de la région Fitovinagny (Sud-Est de Madagascar), porté par le Festival Misebosebo.
**Règle n° 1 : tout ce qui s'affiche sur le front est géré dans le back-office.** Aucun texte éditorial en dur dans le code.

## Stack
- **Next.js 16 (App Router)** + **Payload CMS 3.96** installé dans la même app (`src/app/(payload)` = admin + API)
- **PostgreSQL** (`@payloadcms/db-postgres`), éditeur riche **Lexical**, **Mapbox GL** pour la carte
- TypeScript strict, React 19, CSS global à variables (`src/app/(frontend)/styles.css`) — pas de Tailwind pour l'instant
- Langues de contenu : `fr` (défaut, langue de repli), `en`, `mg`. Interface admin : FR / EN.

## Commandes
```bash
npm run dev              # http://localhost:3000 (front) — /admin (back-office)
npm run seed             # données de départ (SEED_FORCE=1 pour tout réimporter)
npm run generate:types   # après TOUTE modification de collection / bloc / global
npm run generate:importmap  # après ajout d'un composant admin personnalisé (force S3_BUCKET pour garder le composant d'envoi direct S3)
npm run typecheck
npm run migrate:create <nom> && npm run migrate   # production (le push auto n'est actif qu'en dev)
npx payload run src/scripts/import-listings.ts fiches.csv [dry-run]   # import CSV → fiches brouillon (modèle : docs/import-listings-template.csv)
npx payload run src/scripts/test-brevo.ts adresse@exemple.com [fr|en|mg]   # test Brevo en sandbox (aucun envoi)
npx payload run src/scripts/sync-newsletter.ts   # renvoie à Brevo les abonnés confirmés non synchronisés
npm run migrate:prod     # migrations via DATABASE_URL_MIGRATE (pooler Supabase « session »)
npm run db:backup        # pg_dump → backups/ (BACKUP_DATABASE_URL, sinon DATABASE_URL_MIGRATE / DATABASE_URL)
npx payload run src/scripts/upload-media.ts [dry-run]   # copie media/ local vers le bucket Supabase
```
Pas de suite de tests ni de linter : la vérification = `npm run typecheck` + `npx payload run src/scripts/check-roles.ts` (droits d'édition en ligne par rôle) + contrôle manuel FR / EN / MG.
Premier lancement : `cp .env.example .env` (renseigner `PAYLOAD_SECRET`, `PREVIEW_SECRET`, `SEED_ADMIN_*`), puis seed.
Postgres : installation locale native (pas de Docker), PostgreSQL 17 sous Windows, service `postgresql-x64-17`, base `misebosebo` sur le port 5432 (créer avec `createdb -U postgres misebosebo`). Poste de dev sous **Windows** : utiliser PowerShell ou Git Bash ; les scripts passent par `cross-env`.

## Arborescence
```
src/
  payload.config.ts           config Payload (collections, globals, localisation, db)
  access/roles.ts             rôles admin / editor / contributor + règles d'accès
  collections/                Users, Media, content.ts (Pages, Posts, Categories, Listings, Events, Artists, Partners, Requests), Taxonomies, Submissions
  globals/index.ts            Settings, Header, Footer, UiLabels (tous les petits textes du site)
  blocks/config.ts            définition des blocs (≈ ACF Flexible Content)
  blocks/RenderBlocks.tsx     rendu front de chaque bloc + chemins d'édition en ligne
  fields/index.ts             champs réutilisables (lien, en-tête de section, thème, icône, isDemo)
  services/                   couches SA / SM / ST (voir conventions)
  components/                 ui.tsx (serveur), client.tsx (client), edit/ (édition en ligne)
  app/(frontend)/[locale]/    routes publiques par langue
  app/(frontend)/actions.ts   server actions (contrôleurs minces)
  i18n/                       locales + listingTypes.ts (les 5 types de fiches, figés dans le code)
  seed/                       données de départ (JSON + images)
docs/                         ARCHITECTURE.md, prototype/ (maquettes HTML de référence)
PROMPTS/                      prompts Claude Code par jalon (voir ROADMAP.md)
```

## Conventions de code (obligatoires)
- **Services** :
  - `XxxSA` — Service Applicatif : logique métier, validations, droits. Appelé par les server actions / route handlers.
  - `XxxSM` — Service Métier : accès aux données (Local API Payload). Appelé par les SA (et en lecture par les pages).
  - `XxxST` — Service Technique : appels externes et outils (e-mail, téléphone, Mapbox, Brevo…).
  - Les pages et actions **n'appellent jamais** `payload.update/create` directement : toujours via SA → SM.
- **Textes** : chaque texte visible vient de Payload (bloc, collection ou global `ui-labels`). Les libellés des types, sous-catégories et équipements sont dans la collection `taxonomies` ; seules les *valeurs* des 5 types (`src/i18n/listingTypes.ts`) sont figées dans le code.
- **Localisation** : tout champ textuel affiché est `localized: true`. Les structures (tableaux de blocs, relations, images) ne le sont pas.
- **Édition en ligne** : tout texte simple rendu dans un bloc passe par `<Editable path="layout.{i}.champ" target={…} />`. Le chemin doit correspondre exactement au champ Payload.
- **Données** : ne jamais inventer d'établissements, coordonnées GPS, tarifs, horaires ou événements. Le contenu d'exemple est marqué `isDemo: true` (badge « Démo »).
- Commentaires et libellés admin en français. Noms de fichiers/variables en anglais.
- Après une modification de schéma : `generate:types` puis `typecheck`. En production : créer une migration.

## Ajouter un bloc (procédure)
1. `src/blocks/config.ts` : créer le `Block` (champs `localized` pour les textes, `themeField`, `sectionHeading()` si utile) et l'ajouter à `ALL_BLOCKS`.
2. `npm run generate:types`.
3. `src/blocks/RenderBlocks.tsx` : écrire le composant (`P<'slug'>`), utiliser `<E path=… />` pour chaque texte, l'ajouter à `REGISTRY` et `BLOCK_LABEL`.
4. Styles dans `styles.css` (réutiliser les classes existantes : `band`, `head`, `cards`, `t-sand`…).
5. Mettre à jour le seed si le bloc doit apparaître par défaut. Vérifier FR / EN / MG.

## Rôles
| Rôle | Contenus | Publier | Utilisateurs & réglages |
|---|---|---|---|
| admin | tout | oui | oui |
| editor | tout | oui | non |
| contributor | ses actualités / fiches / événements | non (brouillons) | non |

## Flux de données (vue d'ensemble — détail dans `docs/ARCHITECTURE.md`)
- **Lecture** : pages Server Components → `src/utilities/data.ts` (`getGlobals`, `getReadContext` mis en cache par requête avec `react.cache`) → `ContentSM` → Local API Payload. Pas d'appel HTTP vers l'API.
- **Écriture** : `actions.ts` → `XxxSA` → `XxxSM`. L'édition en ligne passe par `InlineEditSA.save()`, qui vérifie la langue, le chemin et le type de champ, puis reconstruit la racine du champ (ex. tout `layout` de la langue) avant d'écrire.
- **Hooks** (`src/hooks/contentHooks.ts`) : `setAuthor`, `contributorsSaveDrafts` (un contributeur ne publie jamais), `setPublishedAt` ; `src/utilities/revalidate.ts` invalide le cache Next après chaque modification.
- **Langue** : `src/app/(frontend)/route.ts` redirige `/` selon `Accept-Language` (`pickLocale`, repli visiteur = `en`) ; le repli des *contenus* reste `fr`.
- **Schéma** : `push` automatique en dev uniquement ; en prod, migrations versionnées dans `src/migrations` exécutées pendant le build Vercel de production (`scripts/vercel-build.mjs`), jamais au démarrage.

## Points d'attention
- **Next.js 16** : API et conventions différentes de versions antérieures — lire le guide concerné dans `node_modules/next/dist/docs/` avant d'écrire du code Next (voir `AGENTS.md`, régénéré par `next dev` : ne pas le supprimer).
- **Recherche** : `@payloadcms/plugin-search` alimente la collection `search` (une entrée par document publié et par langue) ; `searchBeforeSync` (`src/hooks/searchSync.ts`) y copie un texte normalisé sans accents (`searchText`) interrogé par `SearchSA`. Après import de contenus existants (ex. en production après migration), utiliser le bouton « Reindex » de la collection dans l'admin.
- **Annuaire réel (M2)** :
  - Les propositions publiques (bloc `submissionForm`, page « proposer ») passent par `SubmissionSA.submit`.
    La collection `submissions` est fermée à l'API publique (`create: () => false`).
    Les photos arrivent en médiathèque avec `consent: false`.
  - Sur une proposition « Acceptée », le bouton « Créer la fiche » (endpoint `/api/submissions/:id/create-listing`) crée une fiche **brouillon** `isDemo: false`.
  - `listings.geo` se saisit avec `GeoPickerField` (clic sur la carte Mapbox, jamais pré-rempli).
  - Le hook `checkSubMatchesType` refuse une sous-catégorie d'un autre type.
- **Migrations et renommages** : `migrate:create` (drizzle) pose des questions interactives quand une colonne ou un enum disparaît. Dans ce cas, générer d'abord une migration d'ajouts en gardant temporairement les anciens champs, puis une migration de nettoyage (voir `20261216_*_m2_annuaire_*`).
- **Carte (M3)** :
  - `src/components/map.tsx` regroupe les points (source GeoJSON `cluster: true`). Il gère aussi les filtres par type, partagés avec la liste et l'URL (`?types=`), et la « Recherche dans cette zone ».
  - Les points et le lien « Itinéraire » sont préparés côté serveur par `src/utilities/map.ts`.
  - Le bloc « Carte » affiche la carte seule ; la page `/[locale]/map` ajoute la liste (`list`).
- **Hors ligne (M3)** :
  - `public/sw.js` (service worker écrit à la main) garde les pages consultées (60) et les médias.
  - Sans réseau, il sert `/[locale]/offline`, qui liste les fiches gardées.
  - `OfflineSupport` (`src/components/offline.tsx`) ne l'enregistre que pour les visiteurs non connectés. Pour un utilisateur connecté, il le retire et vide les caches `fito-*`.
  - Inactif en dev sauf `NEXT_PUBLIC_OFFLINE_DEV=1`. Changer `VERSION` dans `sw.js` invalide les copies.
- **SEO (M4)** :
  - Le groupe `meta` utilise les champs de `@payloadcms/plugin-seo`, avec les mêmes noms qu'avant (`meta.image` non traduite). Les boutons « Générer » appellent `src/plugins/seo.ts`.
  - Chaque route appelle `pageMeta()` (`src/utilities/metadata.ts`), qui produit canonical, `hreflang` fr / en / mg / x-default, OpenGraph et Twitter. L'image de repli est le réglage « Image de partage par défaut ».
  - Le contenu `isDemo` est en `noindex` et exclu de `src/app/sitemap.ts`. `robots.ts` bloque tout avec `SEO_NOINDEX=1` (préproduction).
  - Les URL absolues viennent de `NEXT_PUBLIC_SERVER_URL`.
- **Newsletter (M4)** :
  - Bloc `newsletter` → `NewsletterSA` → collection `subscribers` (fermée à l'API) → `BrevoST`.
  - Double opt-in : le lien de l'e-mail ouvre `/[locale]/newsletter?token=…`, et la confirmation se fait par un bouton (les antivirus de messagerie ouvrent les liens). Seule l'empreinte SHA-256 du jeton est stockée.
  - L'abonné n'est ajouté à la liste Brevo (`BREVO_LIST_ID`) qu'après confirmation. Sans `BREVO_API_KEY`, l'e-mail passe par l'adaptateur Payload (console en dev). `BREVO_SANDBOX=1` : aucun envoi réel.
- **Festival (M5)** :
  - Chaque séance du programme (`events.program.sessions`) peut être reliée à ses artistes et à une fiche de l'annuaire (`place`). `src/utilities/program.ts` prépare les jours pour `ProgramTabs`.
  - Pages `/[locale]/artists/[slug]` : la page liste les séances où l'artiste joue. Bloc `artists` : line-up d'un événement ou sélection manuelle.
  - La page événement affiche le programme, le line-up et le JSON-LD schema.org `Event` (`eventJsonLd`). Il ne contient que des données saisies : jamais de tarif, et les artistes de démo sont exclus.
  - Les catégories de partenaires sont des libellés `ui-labels`. Le nombre d'emplacements « à venir » se règle dans le bloc (`emptySlots`, 0 = catégories vides masquées).
- **Production (M6) : Vercel + Supabase** (guide complet : `docs/DEPLOIEMENT.md`) :
  - Base : `DATABASE_URL` = pooler Supabase « transaction » (6543) pour le site ; `DATABASE_URL_MIGRATE` = pooler « session » (5432), choisi quand `MIGRATE_DB=1`. SSL par `DATABASE_SSL=1` ou `DATABASE_CA_CERT`, jamais `sslmode` dans l'URL.
  - `vercel-build` migre uniquement en production (`VERCEL_ENV=production` ou `MIGRATE_ON_BUILD=1`). Les previews lisent la base de prod sans migrer et sont en noindex (`robots.ts`).
  - Médias : `@payloadcms/storage-s3` activé par `S3_BUCKET`. Envoi direct depuis l'admin (`clientUploads`), fichiers servis par l'URL publique du bucket (`src/utilities/mediaUrl.ts`, aussi pour les vignettes admin). `alwaysInsertFields` garde les colonnes `prefix` / `_objectKey` même sans S3 : un seul schéma.
  - E-mails : `@payloadcms/email-nodemailer` (SMTP Brevo) si `SMTP_HOST`, sinon console. `MailST` reste l'unique point d'envoi.
  - Limite Vercel de 4,5 Mo par requête : le formulaire public réduit les photos dans le navigateur (`SUBMISSION_LIMITS` : 1600 px, 1 Mo), `bodySizeLimit` = 4 Mo.
  - Sous Windows, `next build` (Turbopack) peut échouer sur la création de jonctions dans `.next/node_modules` (« Le fichier existe » / « Accès refusé »). Pour vérifier un build en local : `npx next build --webpack`. Vercel (Linux) n'est pas concerné.
- **Mon voyage** : favoris en `localStorage` (`fito-trip`, `src/components/trip.tsx`), aucun stockage serveur ; `/[locale]/trip?ids=…` affiche un voyage partagé.
- Jalons et prompts prêts à l'emploi : `ROADMAP.md` + `PROMPTS/`. Maquettes de référence : `docs/prototype/`.
- `payload run` attend la fin du module : les scripts utilisent un `await` de premier niveau.
- Le front lit Payload en direct (rendu dynamique) ; la Live Preview passe par `/next/preview` (utilisateur connecté requis).
- Les numéros malgaches sont normalisés par `PhoneST` (+261…), les liens WhatsApp sont générés côté serveur.
- La carte n'affiche que les fiches ayant des coordonnées réelles (`geo.lat`, `geo.lng`). Jeton : `NEXT_PUBLIC_MAPBOX_TOKEN`.
