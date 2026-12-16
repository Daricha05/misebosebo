# CLAUDE.md — MISEBOSEBO · Discover Fitovinagny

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
npm run generate:importmap  # après ajout d'un composant admin personnalisé
npm run typecheck
npm run migrate:create <nom> && npm run migrate   # production (le push auto n'est actif qu'en dev)
```
Postgres local : `docker compose up -d db`. Poste de dev sous **Windows** : utiliser PowerShell ou Git Bash ; les scripts passent par `cross-env`.

## Arborescence
```
src/
  payload.config.ts           config Payload (collections, globals, localisation, db)
  access/roles.ts             rôles admin / editor / contributor + règles d'accès
  collections/                Users, Media, content.ts (Pages, Posts, Categories, Listings, Events, Artists, Partners, Requests)
  globals/index.ts            Settings, Header, Footer, UiLabels (tous les petits textes du site)
  blocks/config.ts            définition des blocs (≈ ACF Flexible Content)
  blocks/RenderBlocks.tsx     rendu front de chaque bloc + chemins d'édition en ligne
  fields/index.ts             champs réutilisables (lien, en-tête de section, thème, icône, isDemo)
  services/                   couches SA / SM / ST (voir conventions)
  components/                 ui.tsx (serveur), client.tsx (client), edit/ (édition en ligne)
  app/(frontend)/[locale]/    routes publiques par langue
  app/(frontend)/actions.ts   server actions (contrôleurs minces)
  i18n/                       locales + vocabulaire structurel (types/sous-catégories)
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
- **Textes** : chaque texte visible vient de Payload (bloc, collection ou global `ui-labels`). Seul `src/i18n/dict.ts` contient du vocabulaire structurel (types de fiches, équipements) — à migrer en collection si l'équipe veut l'éditer.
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

## Points d'attention
- `payload run` attend la fin du module : les scripts utilisent un `await` de premier niveau.
- Le front lit Payload en direct (rendu dynamique) ; la Live Preview passe par `/next/preview` (utilisateur connecté requis).
- Les numéros malgaches sont normalisés par `PhoneST` (+261…), les liens WhatsApp sont générés côté serveur.
- La carte n'affiche que les fiches ayant des coordonnées réelles (`geo.lat`, `geo.lng`). Jeton : `NEXT_PUBLIC_MAPBOX_TOKEN`.
