# Architecture — Discover Fitovinagny

## Vue d'ensemble
```
Navigateur ──► Next.js 16 (une seule application)
                ├─ app/(frontend)/[locale]/…   site public FR / EN / MG (Server Components)
                ├─ app/(payload)/admin          back-office Payload (généré)
                ├─ app/(payload)/api            API REST + GraphQL Payload
                └─ actions.ts                   server actions : édition en ligne, formulaires
                         │
                services SA → SM → ST
                         │
                Payload Local API ──► PostgreSQL      (médias : disque en dev, S3/R2 en prod)
```
Le front lit Payload **sans passer par HTTP** (Local API dans les Server Components) : pas de double déploiement, pas de CORS.

## Modèle de contenu (≈ ACF)
| Payload | Équivalent WordPress / ACF | Contenu |
|---|---|---|
| `pages` + champ `layout` (blocs) | Pages + Flexible Content | Accueil, Culture, Festival, Guide, toute nouvelle page |
| 16 blocs (`src/blocks/config.ts`) | Layouts ACF | hero, texte+image, catégories, sélection de fiches, cartes à icônes, événement à la une, programme, actualités, galerie, rangées éditoriales, guide pratique, partenaires, carte, appel à l'action, formulaire, texte libre |
| `posts` + `categories` | Articles + catégories | Actualités |
| `listings` | CPT + champs conditionnels | Annuaire : lieu, restaurant, hébergement, activité, artisan (onglet « Détails » selon le type) |
| `events` (+ `program` jour/créneau), `artists`, `partners` | CPT | Festival et agenda |
| `requests` | Formulaires (Gravity/CF7) | Contacts, réservations, partenariats reçus |
| globals `settings`, `header`, `footer`, `ui-labels` | Options pages | Identité, navigation, pied de page, **tous les libellés d'interface** |
| `media` | Médiathèque | Images avec texte alternatif localisé, crédit, case « droits vérifiés » |

Chaque bloc a un champ `theme` (fond : clair, sable, terre cuite, vert, noir) pour composer les pages sans développeur.

## Édition directe sur le site
```
Utilisateur connecté (cookie Payload)
  └─ layout : payload.auth() → EditProvider(canEdit) + AdminBar
       └─ « Modifier sur le site » → classe .editing sur <html>
            └─ <Editable path="layout.3.title" target={pages:12}> devient contentEditable
                 └─ blur → server action saveInline()
                      └─ InlineEditSA.save()
                           ├─ vérifie : connecté, langue, chemin, champ texte uniquement
                           ├─ ContentSM.readForEdit()  (droits Payload appliqués)
                           ├─ reconstruit la racine du champ (ex. tout `layout` de la langue)
                           └─ ContentSM.writeForEdit() : publié (éditeur) ou brouillon (contributeur)
       └─ router.refresh() → la page se met à jour
```
- Textes simples : éditables en place. Images, liens, ordre des blocs, fiches : bouton « ✎ » de chaque bloc → document dans l'admin.
- **Live Preview** dans l'admin : aperçu côte à côte (mobile / tablette / desktop) pendant la saisie.
- Les modifications respectent la langue affichée : éditer `/en` modifie l'anglais seulement.

## Rôles et droits
- `admin` : tout + utilisateurs + réglages.
- `editor` : crée, modifie, publie tous les contenus ; lit les demandes reçues.
- `contributor` : crée des actualités / fiches / événements, ne modifie que les siens, **ne publie jamais** (hook `contributorsSaveDrafts`).
- Visiteurs : lisent uniquement les documents publiés.
Vérification automatisée : `npx payload run src/scripts/check-roles.ts`.

## Routes publiques
| URL | Contenu |
|---|---|
| `/` | redirection selon la langue du navigateur |
| `/{fr,en,mg}` | page `home` |
| `/{locale}/{slug}` | page par blocs (culture, festival, guide…) |
| `/{locale}/explore/{places,restaurants,stays,activities,artisans}` | annuaire filtrable (rendu serveur) |
| `/{locale}/listing/{slug}` | fiche détaillée + formulaire de contact / réservation |
| `/{locale}/news`, `/{locale}/news/{slug}` | actualités |
| `/{locale}/events/{slug}` | événement |
| `/{locale}/map` | carte Mapbox (fiches avec coordonnées vérifiées) |

## Multilingue
- Contenus : `localization` Payload (`fr` par défaut + repli), sélecteur de langue dans l'admin.
- Interface du site : global `ui-labels` (boutons, filtres, formulaires…).
- Vocabulaire structurel (types, sous-catégories, équipements) : `src/i18n/dict.ts` (à migrer en collection au jalon M2).

## Production
- Hébergement : Vercel (site, admin, API) + Supabase (PostgreSQL via pooler, Storage S3 pour les médias) + Brevo (e-mails). Procédure : `docs/DEPLOIEMENT.md`.
- `push` du schéma actif seulement en développement ; en production, migrations versionnées (`src/migrations`) appliquées par le build Vercel de production (`scripts/vercel-build.mjs`, via `DATABASE_URL_MIGRATE`).
- Variables : voir `.env.example` (base, S3_*, SMTP_*, BREVO_*, `NEXT_PUBLIC_SERVER_URL`, `NEXT_PUBLIC_MAPBOX_TOKEN`).
- Sauvegardes : `npm run db:backup` (pg_dump) ; médias dans le bucket Supabase.
