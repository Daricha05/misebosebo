import type { CollectionConfig, Field } from 'payload'
import { slugField } from 'payload'
import { anyone, editors, editorsOrOwnDocs, publishedOrStaff, staff } from '@/access/roles'
import { ALL_BLOCKS } from '@/blocks/config'
import { demoFlag } from '@/fields'
import { contributorsSaveDrafts, setAuthor, setPublishedAt } from '@/hooks/contentHooks'
import { previewUrl } from '@/utilities/preview'

const seoFields: Field = {
  name: 'meta',
  label: 'SEO',
  type: 'group',
  fields: [
    { name: 'title', type: 'text', localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}

const authorField: Field = {
  name: 'author',
  type: 'relationship',
  relationTo: 'users',
  admin: { position: 'sidebar', readOnly: true },
}

const drafts = { drafts: { autosave: { interval: 800 } }, maxPerDoc: 30 } as const

/* ---------------------------------------------------------------- Pages */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    group: 'Contenus',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: { url: ({ data, locale }) => previewUrl('pages', data?.slug, locale?.code) },
    preview: (data, { locale }) => previewUrl('pages', data?.slug as string, locale),
  },
  access: { read: publishedOrStaff, create: editors, update: editors, delete: editors },
  versions: drafts,
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField({ useAsSlug: 'title' }),
    {
      type: 'tabs',
      tabs: [
        { label: 'Sections', fields: [{ name: 'layout', type: 'blocks', blocks: ALL_BLOCKS, admin: { initCollapsed: true } }] },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
  ],
}

/* ---------------------------------------------------------- Categories */
export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Catégorie d’actualité', plural: 'Catégories d’actualité' },
  admin: { group: 'Actualités', useAsTitle: 'title' },
  access: { read: anyone, create: editors, update: editors, delete: editors },
  fields: [{ name: 'title', type: 'text', localized: true, required: true }, slugField({ useAsSlug: 'title' })],
}

/* -------------------------------------------------------- Posts (news) */
export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Actualité', plural: 'Actualités' },
  admin: {
    group: 'Actualités',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status', 'publishedAt', 'author'],
    livePreview: { url: ({ data, locale }) => previewUrl('posts', data?.slug, locale?.code) },
    preview: (data, { locale }) => previewUrl('posts', data?.slug as string, locale),
  },
  access: { read: publishedOrStaff, create: staff, update: editorsOrOwnDocs, delete: editors },
  versions: drafts,
  hooks: { beforeChange: [setAuthor, contributorsSaveDrafts, setPublishedAt] },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField({ useAsSlug: 'title' }),
    { name: 'excerpt', label: 'Chapô', type: 'textarea', localized: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    authorField,
    demoFlag,
    seoFields,
  ],
}

/* ------------------------------------------- Listings (annuaire / ACF-like) */
export const LISTING_TYPES = [
  { label: 'Lieu à découvrir', value: 'place' },
  { label: 'Restaurant', value: 'restaurant' },
  { label: 'Hébergement', value: 'stay' },
  { label: 'Activité', value: 'activity' },
  { label: 'Artisan', value: 'artisan' },
] as const

export const SUBTYPES: Record<string, { label: string; value: string }[]> = {
  place: [
    { label: 'Plage', value: 'beach' },
    { label: 'Voie d’eau', value: 'water' },
    { label: 'Village', value: 'village' },
    { label: 'Nature', value: 'nature' },
    { label: 'Patrimoine', value: 'heritage' },
    { label: 'Point de vue', value: 'view' },
  ],
  restaurant: [
    { label: 'Poissons & fruits de mer', value: 'seafood' },
    { label: 'Cuisine malgache', value: 'malagasy' },
    { label: 'Gargote / hotely', value: 'street' },
    { label: 'Café', value: 'cafe' },
  ],
  stay: [
    { label: 'Hôtel', value: 'hotel' },
    { label: 'Lodge', value: 'lodge' },
    { label: 'Chambre d’hôtes', value: 'guest' },
    { label: 'Maison d’accueil', value: 'home' },
    { label: 'Insolite', value: 'unusual' },
  ],
  activity: [
    { label: 'Excursion', value: 'excursion' },
    { label: 'Randonnée', value: 'hike' },
    { label: 'Découverte nature', value: 'nature' },
    { label: 'Activité nautique', value: 'water' },
    { label: 'Découverte culturelle', value: 'culture' },
    { label: 'Visite guidée', value: 'guided' },
    { label: 'Expérience artisanale', value: 'craft' },
  ],
  artisan: [
    { label: 'Tissage', value: 'weaving' },
    { label: 'Papier', value: 'paper' },
    { label: 'Vannerie', value: 'basket' },
    { label: 'Bois', value: 'wood' },
  ],
}

const when = (type: string) => (_: unknown, sibling: Record<string, unknown>) => sibling?.type === type
const whenData = (type: string) => (data: Record<string, unknown>) => data?.type === type

export const Listings: CollectionConfig = {
  slug: 'listings',
  labels: { singular: 'Fiche', plural: 'Annuaire (fiches)' },
  admin: {
    group: 'Annuaire',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'featured', 'isDemo', '_status'],
    listSearchableFields: ['title', 'excerpt'],
    livePreview: { url: ({ data, locale }) => previewUrl('listings', data?.slug, locale?.code) },
    preview: (data, { locale }) => previewUrl('listings', data?.slug as string, locale),
  },
  access: { read: publishedOrStaff, create: staff, update: editorsOrOwnDocs, delete: editors },
  versions: drafts,
  hooks: { beforeChange: [setAuthor, contributorsSaveDrafts] },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField({ useAsSlug: 'title' }),
    {
      type: 'row',
      fields: [
        { name: 'type', type: 'select', required: true, options: [...LISTING_TYPES], admin: { width: '50%' } },
        // Sous-catégorie conditionnelle selon le type (comme les « conditional logic » d'ACF)
        ...Object.entries(SUBTYPES).map(
          ([type, options]): Field => ({
            name: `${type}Sub`,
            label: 'Sous-catégorie',
            type: 'select',
            options,
            admin: { width: '50%', condition: when(type) },
          }),
        ),
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Présentation',
          fields: [
            { name: 'excerpt', label: 'Résumé (cartes)', type: 'textarea', localized: true, required: true },
            { name: 'description', type: 'richText', localized: true },
            { name: 'cover', type: 'upload', relationTo: 'media', required: true },
            { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true },
          ],
        },
        {
          label: 'Localisation',
          fields: [
            { name: 'address', type: 'text', localized: true },
            { name: 'town', label: 'Commune', type: 'text' },
            {
              name: 'geo',
              type: 'group',
              admin: { description: 'Coordonnées réelles uniquement (compatibles Mapbox).' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'lat', type: 'number', min: -90, max: 90 },
                    { name: 'lng', type: 'number', min: -180, max: 180 },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', label: 'Téléphone', type: 'text' },
                { name: 'whatsapp', label: 'WhatsApp', type: 'text' },
                { name: 'email', type: 'email' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'website', type: 'text' },
                { name: 'facebook', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Détails',
          description: 'Champs propres au type de fiche',
          fields: [
            {
              name: 'restaurant',
              type: 'group',
              admin: { condition: whenData('restaurant') },
              fields: [
                { name: 'hours', label: 'Horaires', type: 'text', localized: true },
                {
                  name: 'priceRange',
                  label: 'Fourchette de prix',
                  type: 'select',
                  options: ['€', '€€', '€€€'].map((v) => ({ label: v, value: v.length.toString() })),
                },
                { name: 'specialties', type: 'text', localized: true },
              ],
            },
            {
              name: 'stay',
              type: 'group',
              admin: { condition: whenData('stay') },
              fields: [
                {
                  name: 'amenities',
                  label: 'Équipements',
                  type: 'select',
                  hasMany: true,
                  options: [
                    { label: 'Wi-Fi', value: 'wifi' },
                    { label: 'Restaurant', value: 'resto' },
                    { label: 'Parking', value: 'parking' },
                    { label: 'Jardin', value: 'garden' },
                    { label: 'Accès plage', value: 'beach' },
                    { label: 'Navette', value: 'shuttle' },
                    { label: 'Guide local', value: 'guide' },
                    { label: 'Vue sur l’eau', value: 'view' },
                    { label: 'Ventilateur', value: 'fan' },
                    { label: 'Climatisation', value: 'ac' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'rateFrom', label: 'Tarif indicatif à partir de', type: 'number', min: 0 },
                    { name: 'currency', type: 'select', defaultValue: 'MGA', options: ['MGA', 'EUR', 'USD'] },
                  ],
                },
                { name: 'bookingUrl', type: 'text' },
              ],
            },
            {
              name: 'activity',
              type: 'group',
              admin: { condition: whenData('activity') },
              fields: [
                { name: 'duration', type: 'text', localized: true },
                { name: 'provider', label: 'Prestataire', type: 'text' },
                { name: 'meetingPoint', label: 'Point de rendez-vous', type: 'text', localized: true },
              ],
            },
            {
              name: 'artisan',
              type: 'group',
              admin: { condition: whenData('artisan') },
              fields: [
                { name: 'craft', label: 'Savoir-faire', type: 'text', localized: true },
                { name: 'visits', label: 'Accueil des visiteurs', type: 'checkbox' },
              ],
            },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    { name: 'featured', label: 'Mise en avant', type: 'checkbox', admin: { position: 'sidebar' } },
    demoFlag,
    authorField,
  ],
}

/* -------------------------------------------------------------- Events */
export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Événement', plural: 'Événements' },
  admin: { group: 'Agenda', useAsTitle: 'title', defaultColumns: ['title', 'startDate', 'isFestival', '_status'] },
  access: { read: publishedOrStaff, create: staff, update: editorsOrOwnDocs, delete: editors },
  versions: drafts,
  hooks: { beforeChange: [setAuthor, contributorsSaveDrafts] },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField({ useAsSlug: 'title' }),
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date', required: true },
        { name: 'endDate', type: 'date' },
        { name: 'isFestival', label: 'Festival Misebosebo', type: 'checkbox' },
      ],
    },
    { name: 'dateLabel', label: 'Dates affichées (ex. 19–23 décembre 2026)', type: 'text', localized: true },
    { name: 'venue', label: 'Lieu', type: 'text', localized: true },
    { name: 'excerpt', type: 'textarea', localized: true },
    { name: 'description', type: 'richText', localized: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    {
      name: 'program',
      label: 'Programme',
      type: 'array',
      admin: { description: 'Une entrée par journée. Ne publier que des informations confirmées.' },
      fields: [
        { type: 'row', fields: [{ name: 'date', type: 'date', required: true }, { name: 'title', type: 'text', localized: true }] },
        {
          name: 'sessions',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'period', label: 'Créneau', type: 'text', localized: true },
                { name: 'time', label: 'Horaires', type: 'text' },
              ],
            },
            { name: 'title', label: 'Activité', type: 'text', localized: true },
            { name: 'venue', label: 'Lieu', type: 'text', localized: true },
            { name: 'description', type: 'textarea', localized: true },
          ],
        },
      ],
    },
    { name: 'artists', type: 'relationship', relationTo: 'artists', hasMany: true },
    demoFlag,
    authorField,
  ],
}

/* ------------------------------------------------------------- Artists */
export const Artists: CollectionConfig = {
  slug: 'artists',
  labels: { singular: 'Artiste', plural: 'Artistes' },
  admin: { group: 'Agenda', useAsTitle: 'name' },
  access: { read: anyone, create: editors, update: editors, delete: editors },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'origin', type: 'text', localized: true },
    { name: 'bio', type: 'textarea', localized: true },
    { name: 'link', type: 'text' },
  ],
}

/* ------------------------------------------------------------ Partners */
export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'Partenaire', plural: 'Partenaires' },
  admin: { group: 'Agenda', useAsTitle: 'name', defaultColumns: ['name', 'category', 'order'] },
  access: { read: anyone, create: editors, update: editors, delete: editors },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Partenaire institutionnel', value: 'institutional' },
        { label: 'Sponsor officiel', value: 'sponsor' },
        { label: 'Partenaire média', value: 'media' },
        { label: 'Partenaire touristique', value: 'tourism' },
      ],
    },
    { name: 'url', type: 'text' },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

/* ------------------------------------------- Requests (contact, booking) */
export const Requests: CollectionConfig = {
  slug: 'requests',
  labels: { singular: 'Demande', plural: 'Demandes reçues' },
  admin: { group: 'Administration', useAsTitle: 'name', defaultColumns: ['kind', 'name', 'listing', 'status', 'createdAt'] },
  // Création uniquement via le service RequestSA (server action), jamais par l'API publique
  access: { read: editors, create: () => false, update: editors, delete: editors },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          options: [
            { label: 'Contact', value: 'contact' },
            { label: 'Réservation', value: 'booking' },
            { label: 'Partenariat', value: 'partner' },
          ],
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'new',
          options: [
            { label: 'Nouvelle', value: 'new' },
            { label: 'En cours', value: 'progress' },
            { label: 'Traitée', value: 'done' },
          ],
        },
      ],
    },
    { name: 'listing', type: 'relationship', relationTo: 'listings' },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'email', type: 'email', required: true }, { name: 'phone', type: 'text' }] },
    { type: 'row', fields: [{ name: 'dates', type: 'text' }, { name: 'guests', type: 'number' }, { name: 'locale', type: 'text' }] },
    { name: 'message', type: 'textarea', required: true },
    { name: 'notes', label: 'Notes internes', type: 'textarea' },
  ],
}
