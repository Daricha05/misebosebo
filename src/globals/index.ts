import type { Field, GlobalConfig } from 'payload'
import { admins, anyone, editors } from '@/access/roles'
import { iconField, linkGroup } from '@/fields'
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
            {
              name: 'seoImage',
              label: 'Image de partage par défaut',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Utilisée sur les réseaux sociaux quand une page n’a ni image SEO ni image principale (format paysage conseillé).' },
            },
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
    {
      name: 'nav',
      label: 'Menu principal',
      type: 'array',
      maxRows: 9,
      admin: { description: 'Une entrée avec des sous-liens devient un menu déroulant (son propre lien est alors ignoré).' },
      fields: [
        { ...iconField('icon'), label: 'Icône', defaultValue: undefined, admin: { description: 'Facultative : si elle est choisie, seule l’icône s’affiche (le libellé reste lu par les lecteurs d’écran).' } },
        linkGroup('link'),
        {
          name: 'children',
          label: 'Sous-liens',
          type: 'array',
          maxRows: 8,
          fields: [{ ...iconField('icon'), label: 'Icône', defaultValue: undefined }, linkGroup('link')],
        },
      ],
    },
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
    {
      name: 'background',
      label: 'Image de fond',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Paysage large (environ 2048 × 768), partie gauche sombre : les textes s’y posent. Sans image : vert uni.' },
    },
    { name: 'about', type: 'textarea', localized: true },
    {
      name: 'columns',
      type: 'array',
      maxRows: 4,
      fields: [
        t('title', 'Titre'),
        { ...iconField('icon'), label: 'Icône du titre', defaultValue: undefined },
        { name: 'links', type: 'array', fields: [linkGroup('link')] },
      ],
    },
    {
      name: 'newsletter',
      label: 'Encart newsletter',
      type: 'group',
      fields: [
        { name: 'enabled', label: 'Afficher l’encart', type: 'checkbox', defaultValue: false },
        { name: 'title', label: 'Titre', type: 'text', localized: true, admin: { condition: (_, s) => Boolean(s?.enabled) } },
        { name: 'text', label: 'Texte', type: 'textarea', localized: true, admin: { condition: (_, s) => Boolean(s?.enabled) } },
      ],
    },
    t('copyright', 'Copyright', '© 2026 Misebosebo. Tous droits réservés.'),
    { name: 'origin', label: 'Mention d’origine (avec drapeau malgache)', type: 'text', localized: true },
    { name: 'legalLinks', label: 'Liens légaux (en bas à droite)', type: 'array', maxRows: 5, fields: [linkGroup('link')] },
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
  // Commun
  ['close', 'Bouton fermer', 'Fermer'],
  ['prev', 'Bouton précédent', 'Précédent'],
  ['next', 'Bouton suivant', 'Suivant'],
  // Recherche globale
  ['searchTitle', 'Recherche : titre (bouton loupe)', 'Rechercher dans Fitovinagny'],
  ['searchHint', 'Recherche : titre des suggestions', 'Recherches fréquentes'],
  ['searchPopular', 'Recherche : suggestions (séparées par des virgules)', 'Plage, Pirogue, Café, Festival, Lodge'],
  ['searchNone', 'Recherche : aucun résultat', 'Aucun résultat. Essayez « plage », « café » ou « pirogue ».'],
  ['searchKeys', 'Recherche : aide clavier', '↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer'],
  ['searchPages', 'Recherche : groupe Pages', 'Pages'],
  ['searchListings', 'Recherche : groupe Fiches', 'Fiches'],
  ['searchEvents', 'Recherche : groupe Événements', 'Événements'],
  ['searchNews', 'Recherche : groupe Actualités', 'Actualités'],
  // Mon voyage
  ['trip', 'Mon voyage : titre', 'Mon voyage'],
  ['tripEmpty', 'Mon voyage : liste vide', 'Touchez le cœur d’une fiche pour l’enregistrer ici et construire votre voyage.'],
  ['tripAdd', 'Mon voyage : ajouter', 'Ajouter à mon voyage'],
  ['tripAdded', 'Mon voyage : ajouté', 'Ajouté à mon voyage'],
  ['tripRemoved', 'Mon voyage : retiré', 'Retiré de mon voyage'],
  ['tripShare', 'Mon voyage : partager', 'Partager mon voyage'],
  ['tripCopied', 'Mon voyage : lien copié', 'Lien copié'],
  ['tripShared', 'Mon voyage : titre d’un voyage partagé', 'Voyage partagé'],
  ['tripSaveAll', 'Mon voyage : tout enregistrer (voyage partagé)', 'Tout ajouter à mon voyage'],
  ['tripMine', 'Mon voyage : revenir à ma liste', 'Voir mon voyage'],
  // Proposer mon établissement
  ['formType', 'Proposition : type d’établissement', 'Type d’établissement'],
  ['formBizName', 'Proposition : nom de l’établissement', 'Nom de l’établissement'],
  ['formTown', 'Proposition : commune', 'Commune'],
  ['formAddress', 'Proposition : adresse', 'Adresse'],
  ['formDescription', 'Proposition : description', 'Présentation (20 caractères min.)'],
  ['formPhone', 'Proposition : téléphone', 'Téléphone'],
  ['formWebsite', 'Proposition : site web', 'Site web ou page Facebook'],
  ['formPhotos', 'Proposition : photos', 'Photos (4 max., JPG / PNG / WebP)'],
  ['formRequired', 'Mention « champs obligatoires »', '* champs obligatoires'],
  // Carte
  ['mapArea', 'Carte : rechercher dans la zone visible', 'Rechercher dans cette zone'],
  ['mapAreaReset', 'Carte : revenir à toute la région', 'Toute la région'],
  ['mapEmpty', 'Carte : aucun lieu dans la zone / les filtres', 'Aucun lieu ne correspond à ces filtres dans cette zone.'],
  // Hors ligne
  ['offline', 'Hors ligne : bandeau', 'Vous êtes hors ligne : les fiches déjà consultées restent disponibles.'],
  ['offlineLink', 'Hors ligne : lien vers les fiches enregistrées', 'Voir les fiches enregistrées'],
  ['offlineTitle', 'Hors ligne : titre de la page', 'Hors ligne'],
  ['offlineText', 'Hors ligne : texte de la page', 'Cette page n’a pas encore été consultée sur cet appareil. Voici les fiches disponibles sans connexion :'],
  // Festival
  ['partnersInstitutional', 'Partenaires : catégorie institutionnelle', 'Partenaires institutionnels'],
  ['partnersSponsor', 'Partenaires : catégorie sponsors', 'Sponsors officiels'],
  ['partnersMedia', 'Partenaires : catégorie médias', 'Partenaires médias'],
  ['partnersTourism', 'Partenaires : catégorie tourisme', 'Partenaires touristiques'],
  ['eventProgram', 'Événement : titre du programme', 'Programme'],
  ['programWith', 'Programme : « avec » (artistes d’une séance)', 'Avec'],
  ['countdownDays', 'Compte à rebours : jours', 'jours'],
  ['countdownHours', 'Compte à rebours : heures', 'heures'],
  ['countdownMinutes', 'Compte à rebours : minutes', 'minutes'],
  ['countdownSeconds', 'Compte à rebours : secondes', 'secondes'],
  ['artistsSoon', 'Artistes : programmation pas encore annoncée', 'La programmation sera annoncée prochainement.'],
  ['artistOnStage', 'Artiste : titre « au programme »', 'Au programme'],
  ['artistLinks', 'Artiste : titre des liens', 'Écouter et suivre'],
  ['videoPlay', 'Vidéo : bouton lecture (lecteurs d’écran)', 'Lire la vidéo'],
  ['backToTop', 'Bouton « retour en haut » (lecteurs d’écran, info-bulle)', 'Retour en haut'],
  // Newsletter (double opt-in)
  ['newsletterSubmit', 'Newsletter : bouton d’inscription', 'Je m’inscris'],
  ['newsletterSent', 'Newsletter : message après inscription', 'Merci ! Confirmez votre inscription grâce au lien que nous venons de vous envoyer par e-mail.'],
  ['newsletterError', 'Newsletter : adresse invalide', 'Merci d’indiquer une adresse e-mail valide.'],
  ['newsletterEmailSubject', 'Newsletter : objet de l’e-mail de confirmation', 'Confirmez votre inscription à la newsletter'],
  ['newsletterEmailText', 'Newsletter : texte de l’e-mail de confirmation', 'Bonjour, vous avez demandé à recevoir les actualités de Discover Fitovinagny. Confirmez votre inscription en ouvrant ce lien (valable 48 heures) :'],
  ['newsletterEmailButton', 'Newsletter : bouton de confirmation (e-mail et page)', 'Confirmer mon inscription'],
  ['newsletterEmailIgnore', 'Newsletter : mention « pas à l’origine de la demande »', 'Si vous n’êtes pas à l’origine de cette demande, ignorez simplement ce message : vous ne serez pas inscrit.'],
  ['newsletterTitle', 'Newsletter : titre de la page de confirmation', 'Newsletter'],
  ['newsletterConfirmText', 'Newsletter : page de confirmation (avant le clic)', 'Plus qu’une étape : confirmez votre inscription à la newsletter.'],
  ['newsletterConfirmed', 'Newsletter : inscription confirmée', 'Votre inscription est confirmée. À bientôt dans votre boîte mail !'],
  ['newsletterInvalid', 'Newsletter : lien invalide ou expiré', 'Ce lien n’est plus valide (déjà utilisé ou expiré). Vous pouvez vous réinscrire depuis le site.'],
  ['offlineNone', 'Hors ligne : aucune fiche enregistrée', 'Aucune fiche enregistrée pour l’instant. Consultez des fiches quand vous avez du réseau : elles resteront disponibles ici.'],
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
