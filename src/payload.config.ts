import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchPlugin } from '@payloadcms/plugin-search'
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
import { migrations } from './migrations'
import { searchBeforeSync } from './hooks/searchSync'
import { seo } from './plugins/seo'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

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
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // En développement le schéma est synchronisé automatiquement ; en production, utiliser les migrations.
    push: process.env.NODE_ENV !== 'production',
    // En production, les migrations versionnées s'exécutent au démarrage.
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    seo,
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
