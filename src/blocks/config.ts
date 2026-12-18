import type { Block } from 'payload'
import { iconField, linkGroup, linksArray, sectionHeading, themeField } from '@/fields'

/**
 * Blocs de mise en page (équivalent du « Flexible Content » d'ACF).
 * Chaque section du front correspond à un bloc ; les rédacteurs les ajoutent,
 * les réordonnent et les remplissent dans l'admin, en FR / EN / MG.
 */

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heros' },
  fields: [
    {
      name: 'size',
      type: 'select',
      defaultValue: 'full',
      options: [
        { label: 'Plein écran (accueil)', value: 'full' },
        { label: 'Bandeau de page', value: 'page' },
      ],
    },
    { name: 'kicker', label: 'Petit label (ex. MANAKARA — MADAGASCAR)', type: 'text', localized: true },
    { name: 'title', label: 'Titre', type: 'text', localized: true, required: true },
    { name: 'subtitle', label: 'Signature secondaire', type: 'text', localized: true },
    { name: 'text', label: 'Sous-titre', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    linksArray('ctas', 2),
    {
      name: 'quickLinks',
      label: 'Raccourcis « Je cherche »',
      type: 'array',
      maxRows: 6,
      admin: { condition: (_, s) => s?.size === 'full' },
      fields: [iconField(), linkGroup('link')],
    },
  ],
}

export const TextImageBlock: Block = {
  slug: 'textImage',
  labels: { singular: 'Texte + image', plural: 'Textes + images' },
  fields: [
    themeField,
    ...sectionHeading(),
    { name: 'lead', label: 'Chapeau', type: 'textarea', localized: true },
    { name: 'body', label: 'Texte', type: 'richText', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'image2',
      label: 'Image secondaire',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Facultative : petite photo posée en coin sur la principale (collage).' },
    },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Image à gauche', value: 'left' },
        { label: 'Image à droite', value: 'right' },
      ],
    },
    {
      name: 'facts',
      label: 'Chiffres / repères',
      type: 'array',
      maxRows: 4,
      fields: [
        { ...iconField('icon'), label: 'Icône', defaultValue: undefined, admin: { description: 'Facultative.' } },
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'text', type: 'text', localized: true },
      ],
    },
    {
      name: 'highlight',
      label: 'Encadré (ex. thème Mirehareha)',
      type: 'group',
      fields: [
        { name: 'word', type: 'text', localized: true },
        { name: 'label', type: 'text', localized: true },
        { name: 'text', type: 'text', localized: true },
      ],
    },
    linksArray('links', 2),
  ],
}

export const CategoryGridBlock: Block = {
  slug: 'categoryGrid',
  labels: { singular: 'Grille de catégories', plural: 'Grilles de catégories' },
  fields: [
    themeField,
    {
      name: 'background',
      label: 'Image de fond',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Facultative : avec une image, la section passe en deux colonnes (titre et liste des catégories à gauche, tuiles à droite). Garder une zone claire au centre.',
      },
    },
    ...sectionHeading(),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 9,
      fields: [
        { ...iconField('icon'), label: 'Icône', defaultValue: undefined, admin: { description: 'Facultative.' } },
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'text', type: 'text', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        linkGroup('link', { label: false }),
      ],
    },
    linkGroup('cta'),
  ],
}

export const ListingsBlock: Block = {
  slug: 'listings',
  labels: { singular: 'Sélection de fiches', plural: 'Sélections de fiches' },
  fields: [
    themeField,
    {
      name: 'background',
      label: 'Image de fond',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Facultative : décor plein cadre derrière la sélection (garder une zone claire en haut à gauche pour le titre). Remplace le fond de la section.',
      },
    },
    ...sectionHeading(),
    {
      type: 'row',
      fields: [
        {
          name: 'listingType',
          label: 'Type de fiches',
          type: 'select',
          required: true,
          defaultValue: 'place',
          options: [
            { label: 'Lieux', value: 'place' },
            { label: 'Restaurants', value: 'restaurant' },
            { label: 'Hébergements', value: 'stay' },
            { label: 'Activités', value: 'activity' },
            { label: 'Artisans', value: 'artisan' },
          ],
        },
        {
          name: 'source',
          type: 'select',
          defaultValue: 'featured',
          options: [
            { label: 'Mises en avant', value: 'featured' },
            { label: 'Les plus récentes', value: 'latest' },
            { label: 'Sélection manuelle', value: 'manual' },
          ],
        },
        { name: 'limit', type: 'number', defaultValue: 6, min: 1, max: 12 },
        {
          name: 'display',
          type: 'select',
          defaultValue: 'grid',
          options: [
            { label: 'Grille', value: 'grid' },
            { label: 'Carrousel', value: 'rail' },
            { label: 'Mosaïque', value: 'mosaic' },
          ],
        },
      ],
    },
    {
      name: 'manual',
      type: 'relationship',
      relationTo: 'listings',
      hasMany: true,
      admin: { condition: (_, s) => s?.source === 'manual' },
    },
    {
      name: 'aside',
      label: 'Colonne de spécialités (optionnel)',
      type: 'array',
      maxRows: 8,
      fields: [
        { name: 'name', type: 'text', localized: true, required: true },
        { name: 'text', type: 'text', localized: true },
      ],
    },
    linkGroup('cta'),
  ],
}

export const IconCardsBlock: Block = {
  slug: 'iconCards',
  labels: { singular: 'Cartes à icônes', plural: 'Cartes à icônes' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 8,
      fields: [
        iconField(),
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'text', type: 'textarea', localized: true },
        linkGroup('link', { label: false }),
      ],
    },
  ],
}

export const FeaturedEventBlock: Block = {
  slug: 'featuredEvent',
  labels: { singular: 'Événement à la une', plural: 'Événements à la une' },
  fields: [
    themeField,
    { name: 'kicker', type: 'text', localized: true },
    { name: 'event', type: 'relationship', relationTo: 'events', required: true },
    {
      name: 'countdown',
      label: 'Afficher le compte à rebours',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Jusqu’à la date de début de l’événement ; message « en cours » pendant l’événement, plus rien après la date de fin.' },
    },
    {
      type: 'row',
      admin: { condition: (_, s) => Boolean(s?.countdown) },
      fields: [
        { name: 'countdownTitle', label: 'Compte à rebours : titre', type: 'text', localized: true },
        { name: 'countdownLive', label: 'Message pendant l’événement', type: 'text', localized: true },
      ],
    },
    {
      name: 'rows',
      label: 'Lignes d’information',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', localized: true, required: true },
        { name: 'value', type: 'text', localized: true },
      ],
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 3,
      admin: { description: 'La première s’affiche en grand, en fondu à gauche ; les deux suivantes en vignettes.' },
    },
    linkGroup('cta'),
  ],
}

export const ProgramBlock: Block = {
  slug: 'program',
  labels: { singular: 'Programme', plural: 'Programmes' },
  fields: [themeField, ...sectionHeading(), { name: 'event', type: 'relationship', relationTo: 'events', required: true }],
}

export const NewsBlock: Block = {
  slug: 'news',
  labels: { singular: 'Dernières actualités', plural: 'Dernières actualités' },
  fields: [
    themeField,
    ...sectionHeading(),
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 9 },
    linkGroup('cta'),
    {
      name: 'newsletter',
      label: 'Encart newsletter',
      type: 'group',
      admin: { description: 'Facultatif : petite carte d’inscription à droite des actualités (même inscription que le bloc « Inscription newsletter »).' },
      fields: [
        { name: 'enabled', label: 'Afficher l’encart', type: 'checkbox', defaultValue: false },
        { name: 'title', label: 'Titre', type: 'text', localized: true, admin: { condition: (_, s) => Boolean(s?.enabled) } },
        { name: 'text', label: 'Texte', type: 'textarea', localized: true, admin: { condition: (_, s) => Boolean(s?.enabled) } },
        { name: 'note', label: 'Mention sous le formulaire', type: 'text', localized: true, admin: { condition: (_, s) => Boolean(s?.enabled) } },
      ],
    },
  ],
}

export const GalleryBlock: Block = {
  slug: 'gallery',
  labels: { singular: 'Galerie', plural: 'Galeries' },
  fields: [themeField, ...sectionHeading(), { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, required: true }],
}

export const EditorialRowsBlock: Block = {
  slug: 'editorialRows',
  labels: { singular: 'Rangées éditoriales', plural: 'Rangées éditoriales' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'rows',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'text', type: 'textarea', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

export const GuideBlock: Block = {
  slug: 'guide',
  labels: { singular: 'Guide pratique', plural: 'Guides pratiques' },
  fields: [
    themeField,
    { name: 'notice', label: 'Avertissement', type: 'text', localized: true },
    {
      name: 'sections',
      type: 'array',
      fields: [
        { name: 'anchor', type: 'text', required: true, admin: { description: 'ex. arriver, se-deplacer' } },
        iconField(),
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'intro', type: 'textarea', localized: true },
        {
          name: 'items',
          type: 'array',
          fields: [iconField(), { name: 'title', type: 'text', localized: true }, { name: 'text', type: 'textarea', localized: true }],
        },
        {
          name: 'checklist',
          label: 'Liste à cocher (optionnel)',
          type: 'array',
          fields: [{ name: 'label', type: 'text', localized: true, required: true }],
        },
        linksArray('links', 2),
      ],
    },
  ],
}

export const PartnersBlock: Block = {
  slug: 'partners',
  labels: { singular: 'Partenaires', plural: 'Partenaires' },
  fields: [
    themeField,
    ...sectionHeading(),
    { name: 'emptySlotLabel', label: 'Libellé des emplacements vides', type: 'text', localized: true },
    {
      name: 'emptySlots',
      label: 'Emplacements « à venir » par catégorie',
      type: 'number',
      defaultValue: 4,
      min: 0,
      max: 8,
      admin: { description: 'Complète chaque catégorie jusqu’à ce nombre. 0 : les catégories sans partenaire sont masquées.' },
    },
    { name: 'ctaText', type: 'text', localized: true },
    { name: 'ctaLabel', type: 'text', localized: true },
  ],
}

export const MapBlock: Block = {
  slug: 'map',
  labels: { singular: 'Carte', plural: 'Cartes' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'types',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Lieux', value: 'place' },
        { label: 'Restaurants', value: 'restaurant' },
        { label: 'Hébergements', value: 'stay' },
        { label: 'Activités', value: 'activity' },
        { label: 'Artisans', value: 'artisan' },
      ],
    },
  ],
}

/** Bandeau double (maquette « Goûtez la région » + « Où séjourner ? ») : texte court + frise de photos. */
export const DuoBlock: Block = {
  slug: 'duo',
  labels: { singular: 'Bandeau double', plural: 'Bandeaux doubles' },
  fields: [
    themeField,
    {
      name: 'panels',
      label: 'Panneaux',
      type: 'array',
      minRows: 1,
      maxRows: 2,
      fields: [
        { name: 'title', label: 'Titre', type: 'text', localized: true, required: true },
        { name: 'text', label: 'Texte', type: 'textarea', localized: true },
        linkGroup('link'),
        {
          name: 'items',
          label: 'Frise de photos',
          type: 'array',
          minRows: 1,
          maxRows: 6,
          admin: { description: 'Sans photo, une vignette couleur avec l’icône et le nom s’affiche en attendant.' },
          fields: [
            { name: 'name', label: 'Nom', type: 'text', localized: true, admin: { description: 'Facultatif : légende sur la photo.' } },
            { name: 'image', label: 'Photo', type: 'upload', relationTo: 'media' },
            { ...iconField('icon'), label: 'Icône (vignette sans photo)', defaultValue: undefined },
          ],
        },
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Appel à l’action', plural: 'Appels à l’action' },
  fields: [
    { name: 'kicker', type: 'text', localized: true },
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'text', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    linksArray('links', 2),
  ],
}

export const ContactFormBlock: Block = {
  slug: 'contactForm',
  labels: { singular: 'Formulaire de contact', plural: 'Formulaires de contact' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'contact',
      options: [
        { label: 'Contact', value: 'contact' },
        { label: 'Partenariat', value: 'partner' },
      ],
    },
    { name: 'successMessage', type: 'text', localized: true },
  ],
}

export const SubmissionFormBlock: Block = {
  slug: 'submissionForm',
  labels: { singular: 'Formulaire « Proposer mon établissement »', plural: 'Formulaires « Proposer mon établissement »' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'rightsText',
      label: 'Texte de la case « droits sur les photos »',
      type: 'text',
      localized: true,
      defaultValue: 'Je certifie détenir les droits sur ces photos et l’accord des personnes reconnaissables.',
    },
    { name: 'successMessage', label: 'Message après envoi', type: 'text', localized: true },
  ],
}

export const VideoBlock: Block = {
  slug: 'video',
  labels: { singular: 'Vidéo', plural: 'Vidéos' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'source',
      type: 'radio',
      defaultValue: 'embed',
      options: [
        { label: 'YouTube ou Vimeo (recommandé : léger sur réseau mobile)', value: 'embed' },
        { label: 'Fichier de la médiathèque (MP4 / WebM, vidéo courte)', value: 'file' },
      ],
    },
    {
      name: 'url',
      label: 'Lien de la vidéo',
      type: 'text',
      admin: {
        condition: (_, s) => s?.source !== 'file',
        description: 'Ex. https://www.youtube.com/watch?v=… , https://youtu.be/… ou https://vimeo.com/…',
      },
      validate: (v: string | null | undefined) => {
        if (!v) return true
        return /^(https?:\/\/)?((www|m)\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com|vimeo\.com|player\.vimeo\.com)\//i.test(v.trim())
          ? true
          : 'Lien YouTube ou Vimeo attendu.'
      },
    },
    {
      name: 'file',
      label: 'Fichier vidéo',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: { condition: (_, s) => s?.source === 'file' },
    },
    {
      name: 'poster',
      label: 'Image d’aperçu',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'Affichée avant la lecture. Facultative pour YouTube (miniature de la vidéo utilisée).' },
    },
    { name: 'caption', label: 'Légende', type: 'text', localized: true },
    {
      name: 'emptyText',
      label: 'Texte tant qu’aucune vidéo n’est renseignée',
      type: 'text',
      localized: true,
      defaultValue: 'La vidéo sera bientôt en ligne.',
    },
  ],
}

export const ArtistsBlock: Block = {
  slug: 'artists',
  labels: { singular: 'Artistes (line-up)', plural: 'Artistes (line-up)' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'source',
      type: 'radio',
      defaultValue: 'event',
      options: [
        { label: 'Artistes d’un événement (fiche + programme)', value: 'event' },
        { label: 'Sélection manuelle', value: 'manual' },
      ],
    },
    { name: 'event', type: 'relationship', relationTo: 'events', admin: { condition: (_, s) => s?.source !== 'manual' } },
    { name: 'artists', type: 'relationship', relationTo: 'artists', hasMany: true, admin: { condition: (_, s) => s?.source === 'manual' } },
    {
      name: 'emptyText',
      label: 'Texte si aucun artiste',
      type: 'text',
      localized: true,
      admin: { description: 'Sinon le libellé « artistsSoon » est utilisé.' },
    },
  ],
}

export const NewsletterBlock: Block = {
  slug: 'newsletter',
  labels: { singular: 'Inscription newsletter', plural: 'Inscriptions newsletter' },
  fields: [
    themeField,
    ...sectionHeading(),
    {
      name: 'note',
      label: 'Mention sous le formulaire',
      type: 'text',
      localized: true,
      defaultValue: 'Un e-mail de confirmation vous sera envoyé. Désinscription en un clic depuis chaque newsletter.',
    },
    { name: 'successMessage', label: 'Message après inscription (sinon libellé « newsletterSent »)', type: 'text', localized: true },
  ],
}

export const RichContentBlock: Block = {
  slug: 'richContent',
  labels: { singular: 'Texte libre', plural: 'Textes libres' },
  fields: [themeField, { name: 'content', type: 'richText', localized: true, required: true }],
}

export const ALL_BLOCKS: Block[] = [
  HeroBlock,
  TextImageBlock,
  CategoryGridBlock,
  ListingsBlock,
  DuoBlock,
  IconCardsBlock,
  FeaturedEventBlock,
  ProgramBlock,
  NewsBlock,
  GalleryBlock,
  EditorialRowsBlock,
  GuideBlock,
  PartnersBlock,
  MapBlock,
  CtaBlock,
  ContactFormBlock,
  SubmissionFormBlock,
  VideoBlock,
  ArtistsBlock,
  NewsletterBlock,
  RichContentBlock,
]
