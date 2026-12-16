import type { Field, GroupField, SelectField } from 'payload'

/* Icônes disponibles dans les blocs (noms Lucide utilisés par le front) */
export const ICONS = [
  'menu', 'x', 'arrow', 'up', 'left', 'right', 'pin', 'cal', 'clock', 'globe', 'users', 'music', 'mic', 'sparkles', 'utensils', 'scissors', 'store', 'activity', 'leaf', 'compass', 'mountain', 'waves', 'home', 'plane', 'repeat', 'link', 'heart', 'zoom', 'mail', 'check', 'fb', 'ig', 'tt', 'yt', 'search', 'phone', 'chat', 'nav', 'map', 'bed', 'grid', 'plus', 'minus', 'target', 'wifi', 'car', 'info', 'bus', 'train', 'cash', 'alert', 'camera', 'sun', 'cross', 'lang', 'ticket', 'calendar',
] as const

export const iconField = (name = 'icon'): SelectField => ({
  name,
  type: 'select',
  defaultValue: 'arrow',
  options: ICONS.map((i) => ({ label: i, value: i })),
})

/** Fond de section, commun à tous les blocs (« comme ACF ») */
export const themeField: SelectField = {
  name: 'theme',
  label: 'Fond de la section',
  type: 'select',
  defaultValue: 'light',
  options: [
    { label: 'Clair', value: 'light' },
    { label: 'Sable', value: 'sand' },
    { label: 'Terre cuite', value: 'terracotta' },
    { label: 'Vert profond', value: 'green' },
    { label: 'Noir doux', value: 'dark' },
  ],
}

/** En-tête de section réutilisable : sur-titre, titre, intro */
export const sectionHeading = (): Field[] => [
  { name: 'kicker', label: 'Sur-titre', type: 'text', localized: true },
  { name: 'title', label: 'Titre', type: 'text', localized: true },
  { name: 'intro', label: 'Introduction', type: 'textarea', localized: true },
]

/** Lien : page interne, route du site ou URL externe */
export const ROUTES = [
  { label: 'Accueil', value: 'home' },
  { label: 'Actualités', value: 'news' },
  { label: 'Carte', value: 'map' },
  { label: 'Lieux', value: 'explore/places' },
  { label: 'Restaurants', value: 'explore/restaurants' },
  { label: 'Hébergements', value: 'explore/stays' },
  { label: 'Activités', value: 'explore/activities' },
  { label: 'Artisans', value: 'explore/artisans' },
]

export const linkGroup = (name = 'link', opts: { label?: boolean } = { label: true }): GroupField => ({
  name,
  type: 'group',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'page',
          options: [
            { label: 'Page', value: 'page' },
            { label: 'Rubrique', value: 'route' },
            { label: 'URL', value: 'url' },
          ],
          admin: { layout: 'horizontal', width: '40%' },
        },
        ...(opts.label !== false
          ? [{ name: 'label', label: 'Libellé', type: 'text', localized: true, admin: { width: '60%' } } as Field]
          : []),
      ],
    },
    { name: 'page', type: 'relationship', relationTo: 'pages', admin: { condition: (_, s) => s?.type === 'page' } },
    { name: 'route', type: 'select', options: ROUTES, admin: { condition: (_, s) => s?.type === 'route' } },
    { name: 'url', type: 'text', admin: { condition: (_, s) => s?.type === 'url' } },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'primary',
      options: [
        { label: 'Principal', value: 'primary' },
        { label: 'Soleil', value: 'sun' },
        { label: 'Contour', value: 'ghost' },
        { label: 'Discret', value: 'soft' },
      ],
    },
  ],
})

export const linksArray = (name = 'links', maxRows = 3): Field => ({
  name,
  type: 'array',
  maxRows,
  fields: [linkGroup('link')],
})

/** Drapeau « contenu de démonstration », affiché en badge sur le front */
export const demoFlag: Field = {
  name: 'isDemo',
  label: 'Contenu de démonstration (fictif)',
  type: 'checkbox',
  defaultValue: false,
  admin: { position: 'sidebar', description: 'Affiche un badge « Démo » sur le site. À décocher pour les vraies fiches.' },
}
