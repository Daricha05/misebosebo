import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchPlugin } from '@payloadcms/plugin-search'
import { s3Storage } from '@payloadcms/storage-s3'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import path from 'path'
import { buildConfig } from 'payload'
import { fr } from '@payloadcms/translations/languages/fr'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Artists, Categories, Events, Listings, Pages, Partners, Posts, Requests } from './collections/content'
import { Submissions } from './collections/Submissions'
import { Taxonomies } from './collections/Taxonomies'
import { Subscribers } from './collections/Subscribers'
import { Footer, Header, Settings, UiLabels } from './globals'
import { DEFAULT_LOCALE, LOCALES } from './i18n/locales'
import { searchBeforeSync } from './hooks/searchSync'
import { seo } from './plugins/seo'
import { mediaFileURL, mediaStorageEnabled } from './utilities/mediaUrl'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Base de données. En production (Vercel + Supabase), DATABASE_URL = pooler Supabase en mode « transaction »
 * (port 6543) : peu de connexions par instance. Les migrations passent par DATABASE_URL_MIGRATE (pooler en mode
 * « session », port 5432), choisie quand MIGRATE_DB=1 (script `vercel-build`, `npm run migrate:prod`).
 * SSL : DATABASE_CA_CERT (certificat Supabase, contenu PEM) pour une vérification complète, ou DATABASE_SSL=1
 * pour chiffrer sans vérifier le certificat. Ne pas mettre `sslmode` dans l'URL (il remplacerait ce réglage).
 */
const dbUrl = (process.env.MIGRATE_DB === '1' && process.env.DATABASE_URL_MIGRATE) || process.env.DATABASE_URL || ''
// Le PEM collé dans Vercel peut arriver avec des « \n » littéraux
const dbCa = process.env.DATABASE_CA_CERT?.replace(/\\n/g, '\n')
const dbSsl = dbCa ? { ca: dbCa, rejectUnauthorized: true } : process.env.DATABASE_SSL === '1' ? { rejectUnauthorized: false } : undefined

/**
 * Médiathèque sur Supabase Storage (API compatible S3), activée quand S3_BUCKET est renseigné ; sinon fichiers
 * locaux dans /media (développement). Les fichiers sont servis directement par Supabase (bucket public) : ni les
 * images ni les vidéos ne passent par les fonctions Vercel. Les envois de l'admin vont aussi directement au bucket
 * (clientUploads), ce qui contourne la limite de 4,5 Mo des requêtes Vercel.
 */

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' — Misebosebo' },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablette', name: 'tablet', width: 820, height: 1180 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // Interface d'administration en français (et anglais)
  i18n: { supportedLanguages: { fr, en }, fallbackLanguage: 'fr' },
  // Contenus en FR / EN / MG, avec repli sur le français si une traduction manque
  localization: {
    locales: LOCALES.map((l) => ({ code: l.code, label: l.label })),
    defaultLocale: DEFAULT_LOCALE,
    fallback: true,
  },
  collections: [Pages, Posts, Categories, Listings, Taxonomies, Submissions, Events, Artists, Partners, Media, Requests, Subscribers, Users],
  globals: [Settings, Header, Footer, UiLabels],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: dbUrl,
      ssl: dbSsl,
      // Fonctions serverless : quelques connexions par instance, le pooler Supabase mutualise le reste.
      max: Number(process.env.DATABASE_POOL_MAX) || (process.env.VERCEL ? 3 : 10),
      idleTimeoutMillis: 10_000,
    },
    // En développement le schéma est synchronisé automatiquement ; en production, les migrations versionnées
    // (src/migrations) s'exécutent pendant le build Vercel (`vercel-build`), jamais au démarrage d'une fonction.
    push: process.env.NODE_ENV !== 'production',
  }),
  // E-mails (confirmation newsletter, notifications…) : SMTP Brevo quand SMTP_HOST est renseigné ; sinon console.
  ...(process.env.SMTP_HOST
    ? {
        email: nodemailerAdapter({
          defaultFromAddress: process.env.SMTP_FROM || process.env.BREVO_SENDER_EMAIL || '',
          defaultFromName: process.env.SMTP_FROM_NAME || 'Misebosebo',
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
          },
        }),
      }
    : {}),
  sharp,
  plugins: [
    seo,
    s3Storage({
      enabled: mediaStorageEnabled(),
      // Colonnes `prefix` / `_objectKey` présentes même sans S3 : même schéma (et mêmes migrations) partout.
      alwaysInsertFields: true,
      clientUploads: true,
      collections: {
        media: {
          disablePayloadAccessControl: true,
          generateFileURL: mediaFileURL,
        },
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'eu-west-3',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
    // Recherche globale : un index par document publié, synchronisé à chaque enregistrement (une entrée par langue).
    searchPlugin({
      collections: ['pages', 'listings', 'events', 'posts'],
      localize: true,
      defaultPriorities: { pages: 10, listings: 20, events: 30, posts: 40 },
      beforeSync: searchBeforeSync,
      searchOverrides: {
        labels: { singular: 'Résultat de recherche', plural: 'Index de recherche' },
        admin: { group: 'Administration', defaultColumns: ['title', 'listingType', 'priority'] },
        fields: ({ defaultFields }) => [
          ...defaultFields,
          { name: 'excerpt', type: 'textarea', localized: true, admin: { readOnly: true } },
          { name: 'slug', type: 'text', index: true, admin: { readOnly: true, position: 'sidebar' } },
          { name: 'listingType', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
          { name: 'isDemo', type: 'checkbox', admin: { readOnly: true, position: 'sidebar' } },
          { name: 'cover', type: 'upload', relationTo: 'media', admin: { readOnly: true, position: 'sidebar' } },
          { name: 'searchText', type: 'textarea', localized: true, admin: { readOnly: true, description: 'Texte normalisé (sans accents) utilisé par la recherche du site.' } },
        ],
      },
    }),
  ],
})
