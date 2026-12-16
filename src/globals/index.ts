import type { Field, GlobalConfig } from 'payload'
import { admins, anyone, editors } from '@/access/roles'
import { linkGroup } from '@/fields'
import { revalidateAll } from '@/utilities/revalidate'

const t = (name: string, label: string, def?: string): Field => ({
  name,
  label,
  type: 'text',
  localized: true,
  ...(def ? { defaultValue: def } : {}),
})

/* ------------------------------------------------------------ Réglages */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Réglages du site',
  admin: { group: 'Administration' },
  access: { read: anyone, update: admins },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identité',
          fields: [
            { name: 'siteName', type: 'text', defaultValue: 'MISEBOSEBO' },
            t('tagline', 'Signature internationale', 'Discover Fitovinagny'),
            t('secondaryTagline', 'Signature secondaire', 'The Soul of Southeast Madagascar'),
            { name: 'frenchSignature', type: 'text', defaultValue: 'Découvrez une terre de culture, de nature et de rencontres.' },
            { name: 'logo', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Contact & réseaux',
          fields: [
            { type: 'row', fields: [{ name: 'email', type: 'text' }, { name: 'phone', type: 'text' }, { name: 'whatsapp', type: 'text' }] },
            t('address', 'Adresse'),
            {
              name: 'social',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'network', type: 'select', options: ['facebook', 'instagram', 'tiktok', 'youtube', 'linkedin'], required: true },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Bandeau d’information',
          fields: [
            { name: 'bannerEnabled', type: 'checkbox', defaultValue: true },
            t('bannerText', 'Texte du bandeau', 'Plateforme en construction — certaines fiches sont des exemples fictifs.'),
          ],
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------- En-tête */
export const Header: GlobalConfig = {
  slug: 'header',
  label: 'En-tête & navigation',
  admin: { group: 'Mise en page' },
  access: { read: anyone, update: editors },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'nav', label: 'Menu principal', type: 'array', maxRows: 9, fields: [linkGroup('link')] },
    { name: 'mobileNav', label: 'Barre mobile (5 max.)', type: 'array', maxRows: 5, fields: [{ name: 'icon', type: 'text' }, linkGroup('link')] },
  ],
}

/* --------------------------------------------------------- Pied de page */
export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Pied de page',
  admin: { group: 'Mise en page' },
  access: { read: anyone, update: editors },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'about', type: 'textarea', localized: true },
    {
      name: 'columns',
      type: 'array',
      maxRows: 4,
      fields: [t('title', 'Titre'), { name: 'links', type: 'array', fields: [linkGroup('link')] }],
    },
    t('copyright', 'Copyright', '© 2026 Misebosebo. Tous droits réservés.'),
  ],
}

/* ------------------------------------------ Libellés de l'interface (i18n) */
const ui: [string, string, string][] = [
  ['search', 'Placeholder de recherche', 'Rechercher un lieu, un restaurant, une activité…'],
  ['viewDetails', 'Bouton « voir la fiche »', 'Voir la fiche'],
  ['seeAll', 'Lien « tout voir »', 'Tout voir'],
  ['all', 'Filtre « tout »', 'Tout'],
  ['results', 'Compteur de résultats ({n})', '{n} résultats'],
  ['demoBadge', 'Badge démo', 'Démo'],
  ['directions', 'Bouton itinéraire', 'Itinéraire'],
  ['call', 'Bouton appeler', 'Appeler'],
  ['whatsapp', 'Bouton WhatsApp', 'WhatsApp'],
  ['contact', 'Bouton contacter', 'Contacter'],
  ['book', 'Bouton réservation', 'Demande de réservation'],
  ['address', 'Libellé adresse', 'Adresse'],
  ['hours', 'Libellé horaires', 'Horaires'],
  ['price', 'Libellé prix', 'Fourchette de prix'],
  ['amenities', 'Libellé équipements', 'Équipements'],
  ['rates', 'Libellé tarifs', 'Tarifs indicatifs'],
  ['duration', 'Libellé durée', 'Durée'],
  ['provider', 'Libellé prestataire', 'Prestataire'],
  ['onRequest', 'Tarif sur demande', 'Sur demande'],
  ['readMore', 'Lien « lire la suite »', 'Lire la suite'],
  ['news', 'Titre actualités', 'Actualités'],
  ['noResults', 'Aucun résultat', 'Aucun résultat.'],
  ['formName', 'Champ nom', 'Nom complet'],
  ['formEmail', 'Champ e-mail', 'E-mail'],
  ['formMessage', 'Champ message', 'Message'],
  ['formDates', 'Champ dates', 'Dates du séjour'],
  ['formGuests', 'Champ voyageurs', 'Voyageurs'],
  ['formSend', 'Bouton envoyer', 'Envoyer'],
  ['formSuccess', 'Message de succès', 'Merci, votre message a bien été envoyé.'],
  ['formError', 'Message d’erreur', 'Merci de vérifier les champs obligatoires.'],
  ['mapLink', 'Lien vers la carte', 'Carte'],
  ['contactTitle', 'Titre du bloc contact (fiche)', 'Contacter cet établissement'],
  ['mapNote', 'Note sous la carte', 'Les points sans coordonnées vérifiées ne sont pas affichés.'],
]

export const UiLabels: GlobalConfig = {
  slug: 'ui-labels',
  label: 'Libellés de l’interface',
  admin: { group: 'Mise en page', description: 'Tous les petits textes du site (boutons, filtres, formulaires), en FR / EN / MG.' },
  access: { read: anyone, update: editors },
  hooks: { afterChange: [revalidateAll] },
  fields: ui.map(([name, label, def]) => t(name, label, def)),
}

export type UiKey = (typeof ui)[number][0]
