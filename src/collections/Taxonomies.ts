import type { CollectionBeforeValidateHook, CollectionConfig } from 'payload'
import { anyone, editors } from '@/access/roles'
import { iconField } from '@/fields'
import { LISTING_TYPES, isListingType } from '@/i18n/listingTypes'
import { revalidateDoc } from '@/utilities/revalidate'

const KEY_RE = /^[a-z0-9][a-z0-9-]*$/

/** Clé unique par nature (et par type pour les sous-catégories) ; pour un type, la clé est le type lui-même. */
const checkKey: CollectionBeforeValidateHook = async ({ data, originalDoc, req }) => {
  const d = { ...originalDoc, ...data }
  if (!d.kind || !d.key) return data
  if (!KEY_RE.test(d.key)) throw new Error('Clé : lettres minuscules, chiffres et tirets uniquement (ex. « fruits-de-mer »).')
  if (d.kind === 'type' && !isListingType(d.key)) throw new Error(`Clé de type inconnue : ${LISTING_TYPES.map((t) => t.value).join(', ')}.`)
  if (d.kind === 'sub' && !isListingType(d.listingType)) throw new Error('Choisissez le type de fiche de cette sous-catégorie.')
  const dup = await req.payload.find({
    collection: 'taxonomies',
    where: {
      and: [
        { kind: { equals: d.kind } },
        { key: { equals: d.key } },
        ...(d.kind === 'sub' ? [{ listingType: { equals: d.listingType } }] : []),
        ...(originalDoc?.id ? [{ id: { not_equals: originalDoc.id } }] : []),
      ],
    },
    limit: 1,
    depth: 0,
    req,
  })
  if (dup.totalDocs) throw new Error(`La clé « ${d.key} » existe déjà.`)
  return data
}

export const Taxonomies: CollectionConfig = {
  slug: 'taxonomies',
  labels: { singular: 'Taxonomie', plural: 'Taxonomies' },
  admin: {
    group: 'Annuaire',
    useAsTitle: 'label',
    defaultColumns: ['label', 'kind', 'listingType', 'key', 'order'],
    description: 'Libellés des types de fiches, sous-catégories (filtres de l’annuaire) et équipements, en FR / EN / MG.',
  },
  defaultSort: 'order',
  access: { read: anyone, create: editors, update: editors, delete: editors },
  hooks: { beforeValidate: [checkKey], afterChange: [revalidateDoc] },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          label: 'Nature',
          type: 'select',
          required: true,
          options: [
            { label: 'Type de fiche (libellé)', value: 'type' },
            { label: 'Sous-catégorie', value: 'sub' },
            { label: 'Équipement', value: 'amenity' },
          ],
        },
        {
          name: 'listingType',
          label: 'Type de fiche',
          type: 'select',
          options: [...LISTING_TYPES],
          admin: { condition: (data) => data?.kind === 'sub' },
        },
      ],
    },
    { name: 'label', label: 'Libellé', type: 'text', localized: true, required: true },
    {
      type: 'row',
      fields: [
        { name: 'key', label: 'Clé', type: 'text', required: true, index: true, admin: { description: 'Identifiant stable utilisé dans les URL et l’import CSV (ex. « seafood »).' } },
        { ...iconField(), admin: { condition: (data) => data?.kind === 'amenity' } },
        { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
