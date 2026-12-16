# Mise en production : Vercel + Supabase

Le site (Next.js + Payload) tourne sur **Vercel**. La base PostgreSQL et les fichiers de la médiathèque sont sur **Supabase**.
Les e-mails partent par **Brevo**.

```
Visiteur ──► Vercel (pages + /admin + /api)
               ├─► Supabase Postgres : pooler « transaction », port 6543 (DATABASE_URL)
               └─► Supabase Storage (S3) : envoi des fichiers
Visiteur ──► Supabase Storage : images et vidéos servies directement (bucket public, S3_PUBLIC_URL)
Build Vercel ──► migrations : pooler « session », port 5432 (DATABASE_URL_MIGRATE)
```

Régions conseillées : Supabase **Paris (eu-west-3)** et Vercel **cdg1** (déjà réglé dans `vercel.json`). La base et
les fonctions doivent être dans la même région.

---

## 1. Supabase

### 1.1 Projet et base
1. Créer un projet dans la région **West EU (Paris)**. Noter le mot de passe de la base.
2. Bouton **Connect** → onglet *Connection string* :
   - **Transaction pooler** (port **6543**) → `DATABASE_URL` ;
   - **Session pooler** (port **5432**) → `DATABASE_URL_MIGRATE`.
   Ces deux adresses passent par IPv4. La connexion « directe » (IPv6) n'est pas joignable depuis Vercel.
   L'utilisateur a la forme `postgres.REF_PROJET`.
3. Remplacer `[YOUR-PASSWORD]` par le mot de passe. Si celui-ci contient `@`, `:`, `/` ou `#`, l'encoder
   (`@` → `%40`…) ou choisir un mot de passe alphanumérique.
4. **Ne pas** ajouter `?sslmode=…` aux adresses. Le chiffrement se règle avec :
   - `DATABASE_SSL=1` : connexion chiffrée (suffisant pour démarrer) ;
   - ou `DATABASE_CA_CERT` : chiffrée **et** certificat vérifié. Télécharger le certificat dans *Database Settings → SSL
     Configuration*, puis coller tout son contenu PEM (lignes `-----BEGIN CERTIFICATE-----` comprises) dans la variable.

### 1.2 Stockage des médias
1. *Storage → New bucket* : nom `media`, **Public bucket** coché. Limite de taille conseillée : 50 Mo (vidéos courtes).
2. *Project Settings → Storage → S3 Connection* : noter l'**Endpoint** et la **Region**. Créer une clé
   (*New access key*) : noter l'*Access key ID* et la *Secret access key*. La clé secrète ne s'affiche qu'une fois.
3. Adresse publique des fichiers : `https://REF_PROJET.supabase.co/storage/v1/object/public/media` (`S3_PUBLIC_URL`).

Depuis l'admin, les fichiers partent directement du navigateur vers le bucket (« client uploads »), sans passer par
Vercel, qui limite les requêtes à 4,5 Mo. Ce flux repose sur une requête PUT d'un autre domaine (CORS).
Si un envoi échoue dans l'admin avec une erreur CORS (console du navigateur), vérifier les réglages CORS du stockage
Supabase pour le domaine du site.

> Sauvegardes Supabase : le plan Free n'en fait pas. Le plan Pro garde 7 jours de sauvegardes quotidiennes.
> Dans tous les cas, faire aussi les sauvegardes du § 5. Un projet Free inactif pendant 7 jours est mis en pause.

---

## 2. Vercel

1. *Add New → Project* → importer le dépôt GitHub. Framework : Next.js. La commande de build vient de
   `vercel.json` (`npm run vercel-build`).
2. Variables d'environnement (*Settings → Environment Variables*). Les cocher pour **Production** et **Preview**,
   sauf mention contraire :

| Variable | Valeur |
|---|---|
| `DATABASE_URL` | pooler transaction (6543) |
| `DATABASE_URL_MIGRATE` | pooler session (5432) |
| `DATABASE_SSL` | `1` (ou `DATABASE_CA_CERT`) |
| `PAYLOAD_SECRET` | chaîne aléatoire longue (`openssl rand -hex 32`) ; ne plus la changer ensuite |
| `PREVIEW_SECRET` | autre chaîne aléatoire |
| `NEXT_PUBLIC_SERVER_URL` | `https://votre-domaine` (Production) ; à défaut, le domaine `*.vercel.app` du projet |
| `S3_BUCKET` | `media` |
| `S3_ENDPOINT` | endpoint S3 Supabase |
| `S3_REGION` | `eu-west-3` |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | clé S3 Supabase |
| `S3_PUBLIC_URL` | `https://REF_PROJET.supabase.co/storage/v1/object/public/media` |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | jeton Mapbox (restreint au domaine du site) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_FROM_NAME` | SMTP Brevo (§ 4) |
| `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_LIST_ID` | newsletter (§ 4) |

   Ne pas définir `SEO_NOINDEX` en production. Les déploiements *Preview* sont automatiquement exclus des moteurs de
   recherche (robots.txt).
3. **Deploy**. Pour un déploiement de production, `vercel-build` applique d'abord les migrations
   (`src/migrations`) sur la base Supabase, puis construit le site. Le premier déploiement crée donc toutes les tables.

### Domaine
*Settings → Domains* : ajouter le domaine, suivre les instructions DNS, puis mettre `NEXT_PUBLIC_SERVER_URL` à jour et
**redéployer**. Cette adresse sert aux liens canoniques, au sitemap, aux liens des e-mails et à l'admin.
Utiliser l'admin sur ce domaine : sur une adresse de prévisualisation, la connexion peut être refusée.

---

## 3. Premier contenu

La base créée par les migrations est vide. Deux possibilités, à lancer **depuis le poste de développement** une fois
le premier déploiement fait.

### A. Contenu de départ (seed), recommandé
Dans un terminal, avec les variables de production (ne pas modifier `.env` durablement) :
```bash
DATABASE_URL="<pooler session 5432>" DATABASE_SSL=1 \
S3_BUCKET=media S3_ENDPOINT=… S3_REGION=eu-west-3 S3_ACCESS_KEY_ID=… S3_SECRET_ACCESS_KEY=… S3_PUBLIC_URL=… \
SEED_ADMIN_EMAIL=… SEED_ADMIN_PASSWORD=… NODE_ENV=production npm run seed
```
`NODE_ENV=production` empêche la synchronisation automatique du schéma : la base de production n'est modifiée que
par les migrations. Les images du seed partent directement dans le bucket. Changer ensuite le mot de passe admin.

### B. Copier la base locale (contenus déjà saisis en local)
Le schéma doit déjà exister en production (premier déploiement fait) et la base locale être à jour (`npm run dev`).
1. Données seules, sans l'historique des migrations :
   ```bash
   pg_dump -U postgres -h 127.0.0.1 -d misebosebo --data-only --exclude-table-data=payload_migrations \
     --no-owner --no-privileges -f donnees.sql
   psql "<pooler session 5432>" -v ON_ERROR_STOP=1 --single-transaction -f donnees.sql
   ```
   Si la base de production n'est pas vide, la vider d'abord (ou repartir d'un projet neuf). Si `psql` signale
   `transaction_timeout`, supprimer cette ligne en tête de `donnees.sql` (pg_dump 17 → serveur 15).
2. Fichiers de la médiathèque (dossier `media/`) :
   ```bash
   DATABASE_URL="<pooler session 5432>" DATABASE_SSL=1 S3_BUCKET=media S3_ENDPOINT=… S3_REGION=eu-west-3 \
   S3_ACCESS_KEY_ID=… S3_SECRET_ACCESS_KEY=… NODE_ENV=production npx payload run src/scripts/upload-media.ts
   ```
   Ajouter `dry-run` pour un essai sans envoi.

---

## 4. Brevo (e-mails)
1. *Senders, Domains & Dedicated IPs* : authentifier le domaine d'envoi (enregistrements DNS DKIM / DMARC).
2. *SMTP & API* :
   - onglet SMTP → `SMTP_HOST=smtp-relay.brevo.com`, `SMTP_PORT=587`, `SMTP_USER` (identifiant affiché), `SMTP_PASS`
     (clé SMTP). `SMTP_FROM` = adresse du domaine authentifié ;
   - onglet API Keys → `BREVO_API_KEY`.
3. *Contacts → Lists* : créer la liste de la newsletter, son numéro → `BREVO_LIST_ID`.
4. Test sans envoi réel : `npx payload run src/scripts/test-brevo.ts adresse@exemple.com` (sandbox).

Sans `SMTP_HOST`, les e-mails de Payload sont écrits dans les journaux Vercel. Sans `BREVO_API_KEY`, la confirmation
de newsletter passe par le SMTP.

---

## 5. Sauvegardes et restauration

**Sauvegarde** (depuis un poste où `pg_dump` ≥ version du serveur est installé) :
```bash
BACKUP_DATABASE_URL="<pooler session 5432>" npm run db:backup     # → backups/AAAA-MM-JJ_HHMM.dump
```
Sous Windows, si `pg_dump` n'est pas dans le PATH : `PG_DUMP="C:/Program Files/PostgreSQL/17/bin/pg_dump.exe"`.
Conserver les fichiers hors du poste (stockage externe). Les fichiers de la médiathèque sont dans le bucket Supabase :
les télécharger de temps en temps (client S3, ex. `aws s3 sync` avec l'endpoint Supabase).

**Restauration** (remplace le contenu de la base visée) :
```bash
pg_restore --clean --if-exists --no-owner --no-privileges -d "<pooler session 5432>" backups/AAAA-MM-JJ_HHMM.dump
```
Tester une restauration de temps en temps, sur une base locale (`createdb -U postgres misebosebo_restore`, puis la même
commande vers cette base) : comparer le nombre de fiches, médias et pages.

---

## 6. Évolutions du schéma
1. En local : modifier la collection, `npm run generate:types`, puis `npm run migrate:create <nom>`.
2. Vérifier la migration sur une base vide, puis committer `src/migrations/*`.
3. Fusion dans `main` → le déploiement de production applique la migration avant le build.

Les déploiements *Preview* **ne migrent pas** et lisent la base de production. Une branche qui modifie le schéma peut
donc échouer en prévisualisation tant que la migration n'est pas en production. Pour tester ces branches, créer un
second projet Supabase (préproduction) et le relier aux variables *Preview* avec `MIGRATE_ON_BUILD=1` et
`SEO_NOINDEX=1`.

Migration manuelle (ex. depuis le poste) : `DATABASE_URL_MIGRATE="<pooler session 5432>" DATABASE_SSL=1 NODE_ENV=production npm run migrate:prod`.

---

## 7. Limites à connaître
- **4,5 Mo par requête** (Vercel) :
  - le formulaire « Proposer mon établissement » réduit les photos dans le navigateur (1600 px, 1 Mo max. chacune) ;
  - l'admin envoie les fichiers directement au bucket.
- **Pages rendues à chaque visite** : le front lit Payload en direct (édition en ligne, aperçu). Les fichiers statiques
  et les médias sont servis par les CDN de Vercel et de Supabase.
- **Plan Vercel Hobby** : réservé à un usage non commercial. Un site de festival avec partenaires relève plutôt du plan Pro.
- **Hors ligne** : le service worker garde aussi les images venant de Supabase Storage (pas les vidéos).

## 8. Dépannage
| Symptôme | Cause probable |
|---|---|
| `self-signed certificate in certificate chain` | `?sslmode=` dans l'URL, ou `DATABASE_CA_CERT` incomplet : utiliser `DATABASE_SSL=1` ou le certificat complet |
| `Tenant or user not found` | utilisateur `postgres` au lieu de `postgres.REF_PROJET`, ou mauvaise région du pooler |
| `ENETUNREACH` / adresse IPv6 | connexion directe utilisée : prendre les adresses *pooler* |
| Build : erreur pendant `payload migrate` | `DATABASE_URL_MIGRATE` absente ou fausse ; le site n'est pas déployé tant que la migration échoue |
| Images cassées | `S3_PUBLIC_URL` faux, ou bucket non public |
| Envoi de fichier impossible dans l'admin | clé S3, endpoint, ou CORS du stockage (§ 1.2) |
