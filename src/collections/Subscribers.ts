import type { CollectionConfig } from 'payload'
import { editors } from '@/access/roles'
import { LOCALES } from '@/i18n/locales'

/**
 * Abonnés newsletter (double opt-in). Création uniquement via NewsletterSA (bloc « Newsletter »).
 * Une adresse n'est envoyée à Brevo qu'après confirmation ; la date de confirmation sert de preuve de consentement.
 */
export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Abonné', plural: 'Abonnés newsletter' },
  admin: {
    group: 'Newsletter',
    useAsTitle: 'email',
    defaultColumns: ['email', 'status', 'locale', 'brevoSynced', 'confirmedAt'],
    description: 'Inscriptions depuis le site. Les envois se font depuis Brevo, où les abonnés confirmés sont ajoutés automatiquement.',
  },
  access: { read: editors, create: () => false, update: editors, delete: editors },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'En attente de confirmation', value: 'pending' },
        { label: 'Confirmé', value: 'confirmed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'locale', label: 'Langue', type: 'select', options: LOCALES.map((l) => ({ label: l.label, value: l.code })), admin: { position: 'sidebar', readOnly: true } },
    { name: 'confirmedAt', label: 'Confirmé le', type: 'date', admin: { position: 'sidebar', readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'brevoSynced', label: 'Ajouté à Brevo', type: 'checkbox', admin: { position: 'sidebar', readOnly: true } },
    { name: 'requestedAt', label: 'Dernière demande', type: 'date', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'source', label: 'Page d’inscription', type: 'text', admin: { readOnly: true } },
    // Jeton de confirmation : seule son empreinte SHA-256 est stockée, jamais lisible depuis l'admin ou l'API.
    { name: 'tokenHash', type: 'text', index: true, admin: { hidden: true }, access: { read: () => false, update: () => false } },
    { name: 'tokenExpires', type: 'date', admin: { hidden: true }, access: { read: () => false, update: () => false } },
  ],
}
