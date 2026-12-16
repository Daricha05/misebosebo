import type { CollectionConfig } from 'payload'
import { anyone, editors, staff } from '@/access/roles'
import { mediaFileURL } from '@/utilities/mediaUrl'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médiathèque' },
  admin: { group: 'Contenus', defaultColumns: ['filename', 'alt', 'credit', 'consent'] },
  access: { read: anyone, create: staff, update: staff, delete: editors },
  upload: {
    // Vidéos courtes acceptées (bloc « Vidéo ») ; pour les vidéos longues, préférer YouTube / Vimeo (réseau mobile).
    mimeTypes: ['image/*', 'video/mp4', 'video/webm'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 400 },
      { name: 'card', width: 900 },
      { name: 'hero', width: 1920 },
    ],
    // Vignette de l'admin : même adresse que les fichiers (bucket Supabase en production) ; rien pour les vidéos.
    adminThumbnail: ({ doc }) => {
      const thumb = (doc.sizes as { thumb?: { filename?: string | null } } | undefined)?.thumb?.filename
      const folder = [doc.prefix, doc._objectKey].filter(Boolean).join('/')
      return thumb ? mediaFileURL({ filename: thumb, prefix: folder }) : null
    },
  },
  fields: [
    { name: 'alt', label: 'Texte alternatif', type: 'text', localized: true, required: true },
    { name: 'caption', label: 'Légende', type: 'text', localized: true },
    { name: 'credit', label: 'Crédit photo', type: 'text' },
    {
      name: 'consent',
      label: 'Droits et autorisations vérifiés',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Droit d’usage de l’image et accord des personnes reconnaissables.' },
    },
  ],
}
