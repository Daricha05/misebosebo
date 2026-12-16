import type { CollectionConfig } from 'payload'
import { editors } from '@/access/roles'
import { LISTING_TYPES } from '@/i18n/listingTypes'
import { SubmissionSA } from '@/services/submissions/SubmissionSA'

/** Propositions d'établissements envoyées depuis le site (formulaire public « Proposer mon établissement »). */
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: 'Proposition', plural: 'Propositions d’établissements' },
  admin: {
    group: 'Annuaire',
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'town', 'status', 'createdAt'],
    description: 'Passez une proposition en « Acceptée » puis utilisez « Créer la fiche » : une fiche brouillon est créée à partir des informations reçues.',
  },
  // Création uniquement via SubmissionSA (server action), jamais par l'API publique
  access: { read: editors, create: () => false, update: editors, delete: editors },
  endpoints: [
    {
      path: '/:id/create-listing',
      method: 'post',
      handler: async (req) => {
        try {
          const listing = await SubmissionSA.createListing(String(req.routeParams?.id ?? ''), req.user)
          return Response.json({ ok: true, id: listing.id })
        } catch (e) {
          return Response.json({ ok: false, error: e instanceof Error ? e.message : 'Erreur' }, { status: 400 })
        }
      },
    },
  ],
  fields: [
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      defaultValue: 'new',
      required: true,
      options: [
        { label: 'Nouvelle', value: 'new' },
        { label: 'Acceptée', value: 'accepted' },
        { label: 'Refusée', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'listing',
      label: 'Fiche créée',
      type: 'relationship',
      relationTo: 'listings',
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'createListing',
      type: 'ui',
      admin: { position: 'sidebar', components: { Field: '/components/admin/CreateListingButton#CreateListingButton' } },
    },
    {
      type: 'row',
      fields: [
        { name: 'type', label: 'Type', type: 'select', required: true, options: [...LISTING_TYPES] },
        { name: 'name', label: 'Nom de l’établissement', type: 'text', required: true },
      ],
    },
    { type: 'row', fields: [{ name: 'town', label: 'Commune', type: 'text' }, { name: 'address', label: 'Adresse', type: 'text' }] },
    { name: 'description', type: 'textarea', required: true },
    {
      type: 'collapsible',
      label: 'Contact',
      fields: [
        { type: 'row', fields: [{ name: 'contactName', label: 'Personne à contacter', type: 'text', required: true }, { name: 'email', type: 'email', required: true }] },
        { type: 'row', fields: [{ name: 'phone', label: 'Téléphone', type: 'text' }, { name: 'whatsapp', label: 'WhatsApp', type: 'text' }, { name: 'website', label: 'Site / page Facebook', type: 'text' }] },
      ],
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'Images enregistrées dans la médiathèque avec « Droits vérifiés » décoché : à contrôler avant publication.' },
    },
    {
      name: 'rightsDeclared',
      label: 'Le proposant déclare détenir les droits sur les photos',
      type: 'checkbox',
      admin: { readOnly: true },
    },
    { name: 'locale', label: 'Langue du formulaire', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'notes', label: 'Notes internes', type: 'textarea' },
  ],
}
