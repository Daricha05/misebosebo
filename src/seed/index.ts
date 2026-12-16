/**
 * Jeu de données initial — reprend la maquette « Discover Fitovinagny » (FR / EN / MG).
 *   npm run seed                 → n'écrit rien si des pages existent déjà
 *   SEED_FORCE=1 npm run seed    → vide les contenus puis ré-importe tout
 * Les fiches de l'annuaire sont marquées « isDemo » : ce sont des exemples fictifs, sans coordonnées GPS.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const read = <T,>(f: string): T => JSON.parse(fs.readFileSync(path.join(dirname, f), 'utf8'))
type L3 = { fr: string; en: string; mg: string }
type Txt = Record<'fr' | 'en' | 'mg', any> // eslint-disable-line @typescript-eslint/no-explicit-any
const T = read<Txt>('texts.json')
const LISTINGS = read<
  { key: string; type: string; sub: string; img: string; title: L3; excerpt: L3; hours?: string; price?: string; amenities?: string[]; duration?: L3; featured: boolean }[]
>('listings.json')
const LANGS = ['fr', 'en', 'mg'] as const
type Lang = (typeof LANGS)[number]

/* ----------------------------------------------------------------- utils */
const para = (text: string) => ({
  root: {
    type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
    children: text.split('\n\n').map((t) => ({
      type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0,
      children: [{ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Recopie les `id` des lignes (blocs, tableaux) d'un document existant pour mettre à jour une autre langue. */
const withIds = (next: unknown, prev: unknown): unknown => {
  if (Array.isArray(next)) {
    return next.map((x, i) => {
      const p = Array.isArray(prev) ? prev[i] : undefined
      const v = withIds(x, p) as Record<string, unknown>
      return p && typeof p === 'object' && 'id' in p && v && typeof v === 'object' ? { ...v, id: (p as { id: unknown }).id } : v
    })
  }
  if (next && typeof next === 'object' && !(next instanceof Date)) {
    return Object.fromEntries(Object.entries(next).map(([k, v]) => [k, withIds(v, (prev as Record<string, unknown> | undefined)?.[k])]))
  }
  return next
}

const route = (r: string, label?: string, style = 'primary') => ({ type: 'route', route: r, label, style })
const pageLink = (id: number, label?: string, style = 'primary') => ({ type: 'page', page: id, label, style })

/* ------------------------------------------------------------------ main */
async function run() {
  console.log('[seed] démarrage…')
  const payload = await getPayload({ config })
  console.log('[seed] Payload initialisé')
  const force = process.env.SEED_FORCE === '1'
  const { totalDocs } = await payload.count({ collection: 'pages' })
  if (totalDocs && !force) {
    console.log('[seed] Des pages existent déjà. Relancez avec SEED_FORCE=1 pour tout réimporter.')
    process.exit(0)
  }
  if (force) {
    for (const c of ['pages', 'posts', 'listings', 'submissions', 'taxonomies', 'events', 'artists', 'categories', 'partners', 'media'] as const) {
      await payload.delete({ collection: c, where: { id: { exists: true } } })
    }
  }

  /* --- administrateur --- */
  if (!(await payload.count({ collection: 'users' })).totalDocs) {
    await payload.create({
      collection: 'users',
      data: { name: 'Administrateur', email: process.env.SEED_ADMIN_EMAIL || 'admin@example.com', password: process.env.SEED_ADMIN_PASSWORD || 'change-me', role: 'admin' },
    })
    payload.logger.info(`Compte admin créé : ${process.env.SEED_ADMIN_EMAIL || 'admin@example.com'}`)
  }

  /* --- médias --- */
  const ALT: Record<string, string> = {
    shore: 'Plage de sable bordée de filaos face à l’océan Indien', palms: 'Cocotiers en bord de mer', river: 'Groupe de femmes en lamba au bord de l’eau, pirogues à quai',
    weave: 'Artisane tressant une natte', lamba: 'Jeunes femmes en lamba rayés', fete: 'Danse lors d’une fête de village', shop: 'Artisane dans sa boutique de textiles',
    bungalow: 'Bungalow en bois sous les palmiers', dishes: 'Plats malgaches servis avec du riz', paint: 'Danseuses au visage peint', hamlet: 'Village de maisons au toit de chaume',
    resort: 'Lodge en lisière de forêt au bord d’une plage', troupe: 'Troupe de danseuses en lamba',
  }
  const media: Record<string, number> = {}
  for (const f of fs.readdirSync(path.join(dirname, 'images'))) {
    const key = f.replace(/\.jpg$/, '')
    const doc = await payload.create({
      collection: 'media',
      data: { alt: ALT[key] || `Illustration — ${key}`, credit: ALT[key] ? 'Photo fournie par l’équipe' : 'Illustration Misebosebo', consent: false },
      filePath: path.join(dirname, 'images', f),
    })
    media[key] = doc.id
  }
  const M = (k: string) => media[k] ?? media.sunset

  /* --- globals --- */
  const ui: Record<Lang, Record<string, string>> = {
    fr: {
      search: 'Rechercher un lieu, un restaurant, une activité…', viewDetails: 'Voir la fiche', seeAll: 'Tout voir', all: 'Tout', results: '{n} résultats', demoBadge: 'Démo',
      directions: 'Itinéraire', call: 'Appeler', whatsapp: 'WhatsApp', contact: 'Contacter', book: 'Demande de réservation', address: 'Adresse', hours: 'Horaires', price: 'Fourchette de prix',
      amenities: 'Équipements', rates: 'Tarifs indicatifs', duration: 'Durée', provider: 'Prestataire', onRequest: 'Sur demande', readMore: 'Lire la suite', news: 'Actualités', noResults: 'Aucun résultat.',
      formName: 'Nom complet', formEmail: 'E-mail', formMessage: 'Message', formDates: 'Dates du séjour', formGuests: 'Voyageurs', formSend: 'Envoyer',
      formSuccess: 'Merci, votre message a bien été envoyé.', formError: 'Merci de vérifier les champs obligatoires.', mapLink: 'Carte', contactTitle: 'Contacter cet établissement',
      mapNote: 'Seules les fiches dont les coordonnées ont été vérifiées apparaissent sur la carte.',
      close: 'Fermer', prev: 'Précédent', next: 'Suivant',
      searchTitle: 'Rechercher dans Fitovinagny', searchHint: 'Recherches fréquentes', searchPopular: 'Plage, Pirogue, Café, Festival, Lodge',
      searchNone: 'Aucun résultat. Essayez « plage », « café » ou « pirogue ».', searchKeys: '↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer',
      searchPages: 'Pages', searchListings: 'Fiches', searchEvents: 'Événements', searchNews: 'Actualités',
      trip: 'Mon voyage', tripEmpty: 'Touchez le cœur d’une fiche pour l’enregistrer ici et construire votre voyage.',
      tripAdd: 'Ajouter à mon voyage', tripAdded: 'Ajouté à mon voyage', tripRemoved: 'Retiré de mon voyage', tripShare: 'Partager mon voyage',
      tripCopied: 'Lien copié', tripShared: 'Voyage partagé', tripSaveAll: 'Tout ajouter à mon voyage', tripMine: 'Voir mon voyage',
      formType: 'Type d’établissement', formBizName: 'Nom de l’établissement', formTown: 'Commune', formAddress: 'Adresse',
      formDescription: 'Présentation (20 caractères min.)', formPhone: 'Téléphone', formWebsite: 'Site web ou page Facebook',
      formPhotos: 'Photos (4 max., JPG / PNG / WebP, 4 Mo chacune)', formRequired: '* champs obligatoires',
      mapArea: 'Rechercher dans cette zone', mapAreaReset: 'Toute la région', mapEmpty: 'Aucun lieu ne correspond à ces filtres dans cette zone.',
      offline: 'Vous êtes hors ligne : les fiches déjà consultées restent disponibles.', offlineLink: 'Voir les fiches enregistrées', offlineTitle: 'Hors ligne',
      offlineText: 'Cette page n’a pas encore été consultée sur cet appareil. Voici les fiches disponibles sans connexion :',
      partnersInstitutional: 'Partenaires institutionnels', partnersSponsor: 'Sponsors officiels', partnersMedia: 'Partenaires médias', partnersTourism: 'Partenaires touristiques',
      videoPlay: 'Lire la vidéo',
      eventProgram: 'Programme', programWith: 'Avec', artistsSoon: 'La programmation sera annoncée prochainement.', artistOnStage: 'Au programme', artistLinks: 'Écouter et suivre',
      newsletterSubmit: 'Je m’inscris', newsletterSent: 'Merci ! Confirmez votre inscription grâce au lien que nous venons de vous envoyer par e-mail.',
      newsletterError: 'Merci d’indiquer une adresse e-mail valide.', newsletterEmailSubject: 'Confirmez votre inscription à la newsletter',
      newsletterEmailText: 'Bonjour, vous avez demandé à recevoir les actualités de Discover Fitovinagny. Confirmez votre inscription en ouvrant ce lien (valable 48 heures) :',
      newsletterEmailButton: 'Confirmer mon inscription', newsletterEmailIgnore: 'Si vous n’êtes pas à l’origine de cette demande, ignorez simplement ce message : vous ne serez pas inscrit.',
      newsletterTitle: 'Newsletter', newsletterConfirmText: 'Plus qu’une étape : confirmez votre inscription à la newsletter.',
      newsletterConfirmed: 'Votre inscription est confirmée. À bientôt dans votre boîte mail !',
      newsletterInvalid: 'Ce lien n’est plus valide (déjà utilisé ou expiré). Vous pouvez vous réinscrire depuis le site.',
      offlineNone: 'Aucune fiche enregistrée pour l’instant. Consultez des fiches quand vous avez du réseau : elles resteront disponibles ici.',
    },
    en: {
      search: 'Search places, restaurants, activities…', viewDetails: 'View details', seeAll: 'See all', all: 'All', results: '{n} results', demoBadge: 'Demo',
      directions: 'Directions', call: 'Call', whatsapp: 'WhatsApp', contact: 'Contact', book: 'Booking request', address: 'Address', hours: 'Opening hours', price: 'Price range',
      amenities: 'Amenities', rates: 'Indicative rates', duration: 'Duration', provider: 'Provider', onRequest: 'On request', readMore: 'Read more', news: 'News', noResults: 'No results.',
      formName: 'Full name', formEmail: 'Email', formMessage: 'Message', formDates: 'Dates of stay', formGuests: 'Guests', formSend: 'Send',
      formSuccess: 'Thank you, your message has been sent.', formError: 'Please check the required fields.', mapLink: 'Map', contactTitle: 'Contact this establishment',
      mapNote: 'Only listings with verified coordinates appear on the map.',
      close: 'Close', prev: 'Previous', next: 'Next',
      searchTitle: 'Search Fitovinagny', searchHint: 'Popular searches', searchPopular: 'Beach, Pirogue, Coffee, Festival, Lodge',
      searchNone: 'No results. Try “beach”, “coffee” or “pirogue”.', searchKeys: '↑ ↓ to move · Enter to open · Esc to close',
      searchPages: 'Pages', searchListings: 'Listings', searchEvents: 'Events', searchNews: 'News',
      trip: 'My trip', tripEmpty: 'Tap the heart on any listing to save it here and build your trip.',
      tripAdd: 'Save to my trip', tripAdded: 'Saved to my trip', tripRemoved: 'Removed from my trip', tripShare: 'Share my trip',
      tripCopied: 'Link copied', tripShared: 'Shared trip', tripSaveAll: 'Save all to my trip', tripMine: 'See my trip',
      formType: 'Type of business', formBizName: 'Business name', formTown: 'Town', formAddress: 'Address',
      formDescription: 'Description (at least 20 characters)', formPhone: 'Phone', formWebsite: 'Website or Facebook page',
      formPhotos: 'Photos (max. 4, JPG / PNG / WebP, 4 MB each)', formRequired: '* required fields',
      mapArea: 'Search this area', mapAreaReset: 'Whole region', mapEmpty: 'No place matches these filters in this area.',
      offline: 'You are offline: listings you have already viewed are still available.', offlineLink: 'See saved listings', offlineTitle: 'Offline',
      offlineText: 'This page has not been viewed on this device yet. Here are the listings available without a connection:',
      partnersInstitutional: 'Institutional partners', partnersSponsor: 'Official sponsors', partnersMedia: 'Media partners', partnersTourism: 'Tourism partners',
      videoPlay: 'Play the video',
      eventProgram: 'Programme', programWith: 'With', artistsSoon: 'The line-up will be announced soon.', artistOnStage: 'On stage', artistLinks: 'Listen and follow',
      newsletterSubmit: 'Subscribe', newsletterSent: 'Thank you! Please confirm your subscription using the link we have just emailed you.',
      newsletterError: 'Please enter a valid email address.', newsletterEmailSubject: 'Please confirm your newsletter subscription',
      newsletterEmailText: 'Hello, you asked to receive news from Discover Fitovinagny. Please confirm your subscription by opening this link (valid for 48 hours):',
      newsletterEmailButton: 'Confirm my subscription', newsletterEmailIgnore: 'If you did not make this request, simply ignore this message: you will not be subscribed.',
      newsletterTitle: 'Newsletter', newsletterConfirmText: 'One last step: please confirm your newsletter subscription.',
      newsletterConfirmed: 'Your subscription is confirmed. See you soon in your inbox!',
      newsletterInvalid: 'This link is no longer valid (already used or expired). You can subscribe again from the website.',
      offlineNone: 'No saved listings yet. View listings while you have a connection: they will stay available here.',
    },
    mg: {
      search: 'Hitady toerana, fisakafoana, hetsika…', viewDetails: 'Jereo ny antsipiriany', seeAll: 'Jereo daholo', all: 'Rehetra', results: '{n} vokatra', demoBadge: 'Demo',
      directions: 'Lalana', call: 'Antsoy', whatsapp: 'WhatsApp', contact: 'Hifandray', book: 'Fangatahana famandrihana', address: 'Adiresy', hours: 'Ora fisokafana', price: 'Vidiny',
      amenities: 'Fitaovana', rates: 'Vidiny tombana', duration: 'Faharetany', provider: 'Mpanome tolotra', onRequest: 'Raha angatahina', readMore: 'Hamaky bebe kokoa', news: 'Vaovao', noResults: 'Tsy nisy hita.',
      formName: 'Anarana feno', formEmail: 'Mailaka', formMessage: 'Hafatra', formDates: 'Daty hijanonana', formGuests: 'Isan’ny olona', formSend: 'Alefa',
      formSuccess: 'Misaotra, voaray ny hafatrao.', formError: 'Hamarino ireo saha tsy maintsy fenoina.', mapLink: 'Sarintany', contactTitle: 'Hifandray amin’ity toerana ity',
      mapNote: 'Ireo lisitra voamarina ny toerana ihany no hita eo amin’ny sarintany.',
      close: 'Hidio', prev: 'Teo aloha', next: 'Manaraka',
      searchTitle: 'Hikaroka ao Fitovinagny', searchHint: 'Matetika tadiavina', searchPopular: 'Morontsiraka, Lakana, Kafe, Festival, Lodge',
      searchNone: 'Tsy nisy hita. Andramo hoe “morontsiraka”, “kafe” na “lakana”.', searchKeys: '↑ ↓ hifindra · Enter hanokatra · Échap hikatona',
      searchPages: 'Pejy', searchListings: 'Lisitra', searchEvents: 'Zava-mitranga', searchNews: 'Vaovao',
      trip: 'Ny diako', tripEmpty: 'Tsindrio ny fo eo amin’ny lisitra iray mba hitahirizana azy eto sy hananganana ny dianao.',
      tripAdd: 'Ampidiro ao amin’ny diako', tripAdded: 'Voatahiry ao amin’ny diako', tripRemoved: 'Nesorina tao amin’ny diako', tripShare: 'Zarao ny diako',
      tripCopied: 'Voadika ny rohy', tripShared: 'Dia nozaraina', tripSaveAll: 'Ampidiro daholo ao amin’ny diako', tripMine: 'Jereo ny diako',
      formType: 'Karazana orinasa', formBizName: 'Anaran’ny toerana', formTown: 'Kaominina', formAddress: 'Adiresy',
      formDescription: 'Famelabelarana (litera 20 farafahakeliny)', formPhone: 'Finday', formWebsite: 'Tranonkala na pejy Facebook',
      formPhotos: 'Sary (4 farafahabetsany, JPG / PNG / WebP, 4 Mo avy)', formRequired: '* tsy maintsy fenoina',
      mapArea: 'Hikaroka amin’ity faritra ity', mapAreaReset: 'Ny faritra manontolo', mapEmpty: 'Tsy misy toerana mifanaraka amin’ireo sivana ireo eto amin’ity faritra ity.',
      offline: 'Tsy misy tambajotra ianao: mbola azo jerena ireo lisitra efa nojerenao.', offlineLink: 'Jereo ireo lisitra voatahiry', offlineTitle: 'Tsy misy tambajotra',
      offlineText: 'Mbola tsy nojerena tamin’ity fitaovana ity ity pejy ity. Ireto ny lisitra azo jerena na tsy misy tambajotra aza:',
      partnersInstitutional: 'Mpiara-miasa ara-panjakana', partnersSponsor: 'Mpanohana ofisialy', partnersMedia: 'Haino aman-jery', partnersTourism: 'Fizahan-tany',
      videoPlay: 'Alefaso ny horonan-tsary',
      eventProgram: 'Fandaharana', programWith: 'Miaraka amin’i', artistsSoon: 'Ho ambara tsy ho ela ny mpanakanto.', artistOnStage: 'Ao amin’ny fandaharana', artistLinks: 'Henoy sy araho',
      newsletterSubmit: 'Hisoratra anarana', newsletterSent: 'Misaotra! Hamafiso ny fisoratanao amin’ny alalan’ny rohy vao nalefanay tamin’ny mailakao.',
      newsletterError: 'Ampidiro adiresy mailaka marina azafady.', newsletterEmailSubject: 'Hamafiso ny fisoratanao amin’ny gazetiboky',
      newsletterEmailText: 'Salama, nangataka ny handray ny vaovaon’i Discover Fitovinagny ianao. Hamafiso ny fisoratanao amin’ny fanokafana ity rohy ity (manan-kery 48 ora):',
      newsletterEmailButton: 'Hamafiso ny fisoratako', newsletterEmailIgnore: 'Raha tsy ianao no nangataka izany, aza raharahiana ity hafatra ity: tsy ho voasoratra ianao.',
      newsletterTitle: 'Gazetiboky', newsletterConfirmText: 'Dingana iray sisa: hamafiso ny fisoratanao amin’ny gazetiboky.',
      newsletterConfirmed: 'Voamafy ny fisoratanao. Mandra-pihaona ao amin’ny mailakao!',
      newsletterInvalid: 'Tsy manan-kery intsony ity rohy ity (efa nampiasaina na lany daty). Afaka misoratra indray ianao ao amin’ny tranonkala.',
      offlineNone: 'Mbola tsy misy lisitra voatahiry. Jereo ireo lisitra rehefa misy tambajotra: hijanona ho azo jerena eto izy ireo.',
    },
  }
  for (const l of LANGS) await payload.updateGlobal({ slug: 'ui-labels', locale: l, data: ui[l] })

  const settingsText: Record<Lang, { bannerText: string; address: string }> = {
    fr: { bannerText: 'Plateforme en construction — les fiches marquées « Démo » sont des exemples fictifs.', address: 'Manakara, région Fitovinagny, Madagascar' },
    en: { bannerText: 'Platform under construction — listings marked “Demo” are fictitious examples.', address: 'Manakara, Fitovinagny region, Madagascar' },
    mg: { bannerText: 'Sehatra mbola amboarina — ohatra tsy tena izy ireo lisitra misy marika “Demo”.', address: 'Manakara, faritra Fitovinagny, Madagasikara' },
  }
  for (const l of LANGS) {
    await payload.updateGlobal({
      slug: 'settings',
      locale: l,
      data: {
        siteName: 'MISEBOSEBO',
        tagline: 'Discover Fitovinagny',
        secondaryTagline: T[l].home.sec,
        bannerEnabled: true,
        ...settingsText[l],
      },
    })
  }

  /* --- catégories & actualités (exemples) --- */
  const cats: Record<string, number> = {}
  for (const [key, t] of Object.entries({ festival: { fr: 'Festival', en: 'Festival', mg: 'Festival' }, destination: { fr: 'Destination', en: 'Destination', mg: 'Toerana' } })) {
    const c = await payload.create({ collection: 'categories', locale: 'fr', data: { title: t.fr, slug: key, generateSlug: false } })
    for (const l of ['en', 'mg'] as const) await payload.update({ collection: 'categories', id: c.id, locale: l, data: { title: t[l] } })
    cats[key] = c.id
  }

  /* --- événement : festival --- */
  const f = (l: Lang) => T[l].fest
  const dates = ['2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23']
  const festData = (l: Lang) => ({
    title: f(l).t,
    dateLabel: T[l].home.frows[0][1],
    venue: T[l].ui.tbaVenue,
    excerpt: T[l].home.fp,
    description: para(f(l).d),
    program: dates.map((date, i) => ({
      date: `${date}T12:00:00.000Z`,
      title: i === 0 ? f(l).open : i === 4 ? f(l).close : f(l).day.replace('{n}', String(i + 1)),
      sessions: f(l).per.map((period: string) => ({ period, time: '', title: f(l).act, venue: f(l).place, description: f(l).desc })),
    })),
  })
  const fest = await payload.create({
    collection: 'events',
    locale: 'fr',
    data: { ...festData('fr'), slug: 'festival-misebosebo', generateSlug: false, startDate: '2026-12-19T00:00:00.000Z', endDate: '2026-12-23T00:00:00.000Z', isFestival: true, cover: M('troupe'), _status: 'published' },
  })
  for (const l of ['en', 'mg'] as const) {
    await payload.update({ collection: 'events', id: fest.id, locale: l, data: { ...(withIds(festData(l), fest) as object), _status: 'published' } })
  }

  const posts: { cat: string; img: string; t: L3; ex: L3 }[] = [
    {
      cat: 'festival', img: 'troupe',
      t: { fr: 'Exemple — Festival Misebosebo du 19 au 23 décembre 2026', en: 'Example — Misebosebo Festival, 19–23 December 2026', mg: 'Ohatra — Festival Misebosebo, 19–23 Desambra 2026' },
      ex: { fr: 'Article d’exemple : le programme détaillé sera publié ici par les organisateurs.', en: 'Example article: the detailed program will be published here by the organizers.', mg: 'Lahatsoratra ohatra: eto no hamoahan’ny mpikarakara ny fandaharana amin’ny antsipiriany.' },
    },
    {
      cat: 'destination', img: 'shore',
      t: { fr: 'Exemple — Discover Fitovinagny, la nouvelle vitrine de la région', en: 'Example — Discover Fitovinagny, the region’s new showcase', mg: 'Ohatra — Discover Fitovinagny, fitaratra vaovaon’ny faritra' },
      ex: { fr: 'Article d’exemple présentant la plateforme et ses rubriques.', en: 'Example article introducing the platform and its sections.', mg: 'Lahatsoratra ohatra manolotra ny sehatra sy ny fizarana ao aminy.' },
    },
    {
      cat: 'destination', img: 'shop',
      t: { fr: 'Exemple — Professionnels : proposez votre fiche', en: 'Example — Businesses: submit your listing', mg: 'Ohatra — Matihanina: atolory ny lisitrao' },
      ex: { fr: 'Article d’exemple expliquant comment un restaurant, un hébergement ou un artisan peut apparaître sur le site.', en: 'Example article explaining how a restaurant, a stay or an artisan can be listed.', mg: 'Lahatsoratra ohatra manazava ny fomba hisehoan’ny fisakafoana, fandriana na mpanao asa tanana eto.' },
    },
  ]
  for (const [i, p] of posts.entries()) {
    const doc = await payload.create({
      collection: 'posts',
      locale: 'fr',
      data: { title: p.t.fr, slug: slugify(p.t.fr), generateSlug: false, excerpt: p.ex.fr, content: para(p.ex.fr), cover: M(p.img), category: cats[p.cat], isDemo: true, _status: 'published', publishedAt: new Date(Date.now() - i * 86400000).toISOString() },
    })
    for (const l of ['en', 'mg'] as const) await payload.update({ collection: 'posts', id: doc.id, locale: l, data: { title: p.t[l], excerpt: p.ex[l], content: para(p.ex[l]), _status: 'published' } })
  }

  /* --- taxonomies : libellés des types, sous-catégories, équipements (éditables dans l'admin) --- */
  const TAXO = read<{ kind: 'type' | 'sub' | 'amenity'; key: string; listingType?: string; icon?: string; label: L3 }[]>('taxonomies.json')
  const taxId: Record<string, number> = {}
  for (const [order, t] of TAXO.entries()) {
    const doc = await payload.create({
      collection: 'taxonomies',
      locale: 'fr',
      data: { kind: t.kind, key: t.key, label: t.label.fr, order, ...(t.listingType ? { listingType: t.listingType as never } : {}), ...(t.kind === 'amenity' && t.icon ? { icon: t.icon as never } : {}) },
    })
    for (const l of ['en', 'mg'] as const) await payload.update({ collection: 'taxonomies', id: doc.id, locale: l, data: { label: t.label[l] } })
    taxId[`${t.kind}:${t.listingType ?? ''}:${t.key}`] = doc.id
  }

  /* --- annuaire (fiches fictives) --- */
  const REL: Record<string, string[]> = { place: ['shore', 'river', 'hamlet'], restaurant: ['dishes', 'market', 'terrace'], stay: ['bungalow', 'resort', 'house'], activity: ['river', 'hike', 'race'], artisan: ['weave', 'shop', 'craft'] }
  for (const it of LISTINGS) {
    const extra = (l: Lang) => ({
      ...(it.type === 'restaurant' ? { restaurant: { hours: it.hours, priceRange: it.price as '1' | '2' | '3' } } : {}),
      ...(it.type === 'stay' ? { stay: { amenities: (it.amenities ?? []).map((a) => taxId[`amenity::${a}`]).filter(Boolean), currency: 'MGA' as const } } : {}),
      ...(it.type === 'activity' ? { activity: { duration: it.duration?.[l], provider: '' } } : {}),
    })
    const doc = await payload.create({
      collection: 'listings',
      locale: 'fr',
      data: {
        title: it.title.fr,
        slug: slugify(it.title.fr),
        generateSlug: false,
        excerpt: it.excerpt.fr,
        type: it.type as never,
        sub: taxId[`sub:${it.type}:${it.sub}`],
        cover: M(it.img),
        gallery: REL[it.type].filter((k) => k !== it.img).slice(0, 2).map(M),
        town: 'Fitovinagny',
        phone: '',
        featured: it.featured,
        isDemo: true,
        _status: 'published',
        ...extra('fr'),
      } as never,
    })
    for (const l of ['en', 'mg'] as const) {
      await payload.update({ collection: 'listings', id: doc.id, locale: l, data: { title: it.title[l], excerpt: it.excerpt[l], ...extra(l), _status: 'published' } })
    }
  }

  /* --- pages construites par blocs --- */
  const createPage = async (slug: string, build: (l: Lang) => { title: string; layout: unknown[] }) => {
    const fr = build('fr')
    const doc = await payload.create({ collection: 'pages', locale: 'fr', data: { ...fr, slug, generateSlug: false, _status: 'published' } as never })
    for (const l of ['en', 'mg'] as const) {
      const d = build(l)
      await payload.update({ collection: 'pages', id: doc.id, locale: l, data: { title: d.title, layout: withIds(d.layout, doc.layout), _status: 'published' } as never })
    }
    return doc.id
  }

  // pages secondaires d'abord (pour les liens de l'accueil)
  const culture = await createPage('culture', (l) => {
    const u = T[l].cul
    return {
      title: u.t,
      layout: [
        { blockType: 'hero', size: 'page', kicker: T[l].nav.culture, title: u.t, text: u.p, image: M('fete') },
        { blockType: 'editorialRows', rows: u.rows.map(([title, text]: string[], i: number) => ({ title, text, image: M(['hamlet', 'lamba', 'paint', 'weave', 'dishes', 'shop'][i]) })) },
        { blockType: 'gallery', theme: 'sand', kicker: u.pk, title: u.pt, intro: u.pp, images: ['weave', 'shop', 'paint', 'river'].map(M) },
        { blockType: 'iconCards', title: u.rt, items: u.rs.map((text: string, i: number) => ({ icon: ['camera', 'info', 'heart'][i], title: text, text: '' })) },
      ],
    }
  })

  const VIDEO: Record<Lang, { t: string; e: string }> = {
    fr: { t: 'Le festival en vidéo', e: 'La vidéo du festival sera bientôt en ligne.' },
    en: { t: 'The festival on video', e: 'The festival video will be online soon.' },
    mg: { t: 'Ny festival amin’ny horonan-tsary', e: 'Ho hita eto tsy ho ela ny horonan-tsarin’ny festival.' },
  }
  const ARTISTS_TITLE: Record<Lang, string> = { fr: 'Les artistes', en: 'The artists', mg: 'Ireo mpanakanto' }
  const festival = await createPage('festival', (l) => {
    const x = f(l)
    return {
      title: x.t,
      layout: [
        { blockType: 'hero', size: 'page', kicker: T[l].home.fk, title: x.t, text: x.p, image: M('troupe') },
        { blockType: 'textImage', kicker: x.k, title: x.h, lead: x.d, image: M('fete'), highlight: { word: 'Mirehareha', label: x.tl, text: x.tt } },
        { blockType: 'video', theme: 'dark', kicker: x.k, title: VIDEO[l].t, source: 'embed', poster: M('troupe'), emptyText: VIDEO[l].e },
        { blockType: 'categoryGrid', theme: 'green', title: x.xh, items: x.items.map(([title, img]: string[]) => ({ title, text: '', image: M(img) })) },
        { blockType: 'program', kicker: x.pk, title: x.ph, intro: x.pp, event: fest.id },
        { blockType: 'artists', theme: 'sand', kicker: x.pk, title: ARTISTS_TITLE[l], source: 'event', event: fest.id },
        { blockType: 'partners', theme: 'sand', kicker: x.ck, title: T[l].fest.ch, intro: '', emptySlotLabel: T[l].ui.tba, emptySlots: 4, ctaText: x.ch, ctaLabel: x.b1 },
        { blockType: 'contactForm', kind: 'partner', kicker: x.ck, title: x.b2, intro: '' },
      ],
    }
  })

  const guide = await createPage('guide', (l) => {
    const g = T[l].guide
    const N = Object.fromEntries(g.nav.map(([id, label, icon]: string[]) => [id, { label, icon }]))
    const sec = (anchor: string, extra: object) => ({ anchor, icon: N[anchor].icon, title: N[anchor].label, ...extra })
    const opt = (arr: string[][]) => arr.map(([icon, title, text]) => ({ icon, title, text }))
    return {
      title: g.t,
      layout: [
        { blockType: 'hero', size: 'page', kicker: T[l].nav.guide, title: g.t, text: g.p, image: M('train') },
        {
          blockType: 'guide',
          notice: g.warn,
          sections: [
            sec('arrive', { items: opt(g.arrive) }),
            sec('move', { items: opt(g.move) }),
            sec('sleep', { intro: g.sleep, links: [{ link: route('explore/stays', T[l].nav.stay) }, { link: route('map', T[l].nav.map, 'soft') }] }),
            sec('eat', { intro: g.eat, links: [{ link: route('explore/restaurants', T[l].nav.food) }] }),
            sec('tips', { items: opt(g.tips) }),
            sec('prep', { intro: '', checklist: g.chk.map((label: string) => ({ label })) }),
            sec('contacts', { items: g.contacts.map(([title, text]: string[]) => ({ icon: 'phone', title, text })) }),
          ],
        },
        { blockType: 'contactForm', theme: 'sand', title: g.ck, kind: 'contact' },
      ],
    }
  })

  const PROPOSE: Record<Lang, { t: string; p: string; k: string; ft: string; fi: string; rights: string; ok: string }> = {
    fr: {
      t: 'Proposer mon établissement',
      p: 'Restaurant, hébergement, activité, artisan ou lieu à visiter : faites connaître votre adresse aux voyageurs qui découvrent Fitovinagny.',
      k: 'Annuaire',
      ft: 'Présentez votre établissement',
      fi: 'L’équipe Misebosebo vérifie chaque proposition et vous recontacte avant toute publication. L’inscription est gratuite.',
      rights: 'Je certifie détenir les droits sur ces photos et l’accord des personnes reconnaissables.',
      ok: 'Merci ! Votre proposition a bien été reçue. Nous vous recontacterons avant toute publication.',
    },
    en: {
      t: 'List my business',
      p: 'Restaurant, accommodation, activity, artisan or place to visit: introduce your address to travellers discovering Fitovinagny.',
      k: 'Directory',
      ft: 'Tell us about your business',
      fi: 'The Misebosebo team reviews every submission and contacts you before anything is published. Listing is free.',
      rights: 'I confirm that I own the rights to these photos and have the consent of anyone recognisable.',
      ok: 'Thank you! Your submission has been received. We will contact you before anything is published.',
    },
    mg: {
      t: 'Hampiditra ny toerako',
      p: 'Fisakafoana, fandriana, hetsika, mpanao asa tanana na toerana tsidihina: ampahafantaro ny mpandeha mitsidika an’i Fitovinagny ny toeranao.',
      k: 'Lisitra',
      ft: 'Ampahafantaro anay ny toeranao',
      fi: 'Hamarinin’ny ekipan’i Misebosebo ny fangatahana tsirairay ary hifandray aminao izahay alohan’ny famoahana. Maimaim-poana.',
      rights: 'Manamarina aho fa ahy ny zon’ireo sary ireo ary nanaiky ireo olona hita ao.',
      ok: 'Misaotra! Voaray ny fangatahanao. Hifandray aminao izahay alohan’ny famoahana.',
    },
  }
  const propose = await createPage('proposer', (l) => ({
    title: PROPOSE[l].t,
    layout: [
      { blockType: 'hero', size: 'page', kicker: PROPOSE[l].k, title: PROPOSE[l].t, text: PROPOSE[l].p, image: M('shop') },
      { blockType: 'submissionForm', title: PROPOSE[l].ft, intro: PROPOSE[l].fi, rightsText: PROPOSE[l].rights, successMessage: PROPOSE[l].ok },
    ],
  }))

  const NEWSLETTER: Record<Lang, { k: string; t: string; p: string; n: string }> = {
    fr: {
      k: 'Newsletter',
      t: 'Les nouvelles de Fitovinagny',
      p: 'Nouvelles adresses, programme du festival, conseils de voyage : une à deux lettres par mois, pas plus.',
      n: 'Un e-mail de confirmation vous sera envoyé. Désinscription en un clic depuis chaque newsletter.',
    },
    en: {
      k: 'Newsletter',
      t: 'News from Fitovinagny',
      p: 'New places, festival programme, travel tips: one or two letters a month, no more.',
      n: 'You will receive a confirmation email. Unsubscribe in one click from any newsletter.',
    },
    mg: {
      k: 'Gazetiboky',
      t: 'Vaovao avy any Fitovinagny',
      p: 'Toerana vaovao, fandaharan’ny festival, torohevitra ho an’ny dia: taratasy iray na roa isam-bolana, tsy mihoatra.',
      n: 'Hahazo mailaka fanamafisana ianao. Afaka miala amin’ny tsindry iray isaky ny gazetiboky.',
    },
  }

  await createPage('home', (l) => {
    const h = T[l].home
    const catLink: Record<string, object> = {
      culture: pageLink(culture), places: route('explore/places'), food: route('explore/restaurants'), stay: route('explore/stays'), activities: route('explore/activities'), crafts: route('explore/artisans'),
    }
    const catImg: Record<string, string> = { culture: 'paint', places: 'palms', food: 'dishes', stay: 'bungalow', activities: 'hike', crafts: 'shop' }
    const planLink: Record<string, object> = { stay: route('explore/stays'), food: route('explore/restaurants'), places: route('explore/places'), activities: route('explore/activities'), 'guide:move': pageLink(guide) }
    return {
      title: h.t,
      layout: [
        {
          blockType: 'hero', size: 'full', kicker: h.loc, title: h.t, subtitle: h.sec, text: h.sub, image: M('shore'),
          ctas: [{ link: route('explore/places', h.b1, 'sun') }, { link: pageLink(festival, h.b2, 'ghost') }],
          quickLinks: [
            { icon: 'utensils', link: route('explore/restaurants', T[l].nav.food) },
            { icon: 'bed', link: route('explore/stays', T[l].nav.stay) },
            { icon: 'compass', link: route('explore/activities', T[l].nav.activities) },
            { icon: 'map', link: route('map', T[l].nav.map) },
          ],
        },
        { blockType: 'textImage', kicker: h.wk, title: h.wt, lead: h.wl, body: para(h.wp), image: M('river'), facts: h.facts.map(([title, text]: string[]) => ({ title, text })) },
        { blockType: 'categoryGrid', theme: 'sand', kicker: h.ek, title: h.et, intro: h.ep, items: h.cats.map(([k, title, text]: string[]) => ({ title, text, image: M(catImg[k]), link: catLink[k] })) },
        { blockType: 'listings', kicker: h.pk, title: h.pt, intro: h.pp, listingType: 'place', source: 'featured', limit: 8, display: 'rail', cta: route('explore/places', h.all, 'soft') },
        { blockType: 'listings', theme: 'terracotta', kicker: h.tk, title: h.tt, intro: h.tp, listingType: 'restaurant', source: 'featured', limit: 3, display: 'grid', aside: h.specs.map(([name, text]: string[]) => ({ name, text })), cta: route('explore/restaurants', h.tall, 'sun') },
        { blockType: 'listings', kicker: h.sk, title: h.st, intro: h.sp, listingType: 'stay', source: 'featured', limit: 3, display: 'grid', cta: route('explore/stays', h.sall) },
        { blockType: 'listings', theme: 'green', kicker: h.xk, title: h.xt, intro: h.xp, listingType: 'activity', source: 'featured', limit: 5, display: 'mosaic', cta: route('explore/activities', h.xall, 'sun') },
        { blockType: 'featuredEvent', theme: 'dark', kicker: h.fk, event: fest.id, rows: h.frows.map(([label, value]: string[]) => ({ label, value })), images: ['troupe', 'fete', 'paint'].map(M), cta: pageLink(festival, h.fb, 'sun') },
        { blockType: 'news', kicker: T[l].ui.explore, title: ui[l].news, limit: 3, cta: route('news', ui[l].seeAll, 'soft') },
        { blockType: 'newsletter', theme: 'sand', kicker: NEWSLETTER[l].k, title: NEWSLETTER[l].t, intro: NEWSLETTER[l].p, note: NEWSLETTER[l].n },
        { blockType: 'iconCards', kicker: h.lk, title: h.lt, intro: h.lp, items: h.plan.map(([k, title, icon]: string[]) => ({ icon, title, text: T[l].ui.open, link: planLink[k] })) },
        { blockType: 'cta', kicker: h.zk, title: h.zt, text: h.zp, image: M('palms'), links: [{ link: route('explore/places', h.zb, 'sun') }] },
      ],
    }
  })

  /* --- navigation --- */
  const nav = (l: Lang) => [
    pageLink(culture, T[l].nav.culture), route('explore/places', T[l].nav.places), route('explore/restaurants', T[l].nav.food), route('explore/stays', T[l].nav.stay),
    route('explore/activities', T[l].nav.activities), pageLink(festival, T[l].nav.festival), pageLink(guide, T[l].nav.guide), route('news', ui[l].news),
  ].map((link) => ({ link }))
  const mobile = (l: Lang) => [
    { icon: 'home', link: route('home', T[l].bn.home) }, { icon: 'map', link: route('map', T[l].bn.map) }, { icon: 'utensils', link: route('explore/restaurants', T[l].bn.food) },
    { icon: 'bed', link: route('explore/stays', T[l].bn.stay) }, { icon: 'compass', link: route('explore/activities', T[l].bn.activities) },
  ]
  const header = await payload.updateGlobal({ slug: 'header', locale: 'fr', data: { nav: nav('fr'), mobileNav: mobile('fr') } as never })
  for (const l of ['en', 'mg'] as const) {
    await payload.updateGlobal({ slug: 'header', locale: l, data: { nav: withIds(nav(l), header.nav), mobileNav: withIds(mobile(l), header.mobileNav) } as never })
  }
  const foot = (l: Lang) => ({
    about: T[l].foot.about,
    copyright: T[l].foot.copy,
    columns: [
      { title: T[l].foot.h[0], links: ['explore/places', 'explore/restaurants', 'explore/stays', 'explore/activities', 'explore/artisans'].map((r, i) => ({ link: route(r, [T[l].nav.places, T[l].nav.food, T[l].nav.stay, T[l].nav.activities, T[l].nav.crafts][i]) })) },
      { title: T[l].foot.h[1], links: [{ link: pageLink(guide, T[l].nav.guide) }, { link: route('map', T[l].nav.map) }, { link: pageLink(festival, T[l].nav.festival) }, { link: route('news', ui[l].news) }, { link: pageLink(propose, PROPOSE[l].t) }] },
    ],
  })
  const footer = await payload.updateGlobal({ slug: 'footer', locale: 'fr', data: foot('fr') as never })
  for (const l of ['en', 'mg'] as const) await payload.updateGlobal({ slug: 'footer', locale: l, data: withIds(foot(l), footer) as never })

  console.log('[seed] ✔ Terminé : pages, annuaire (démo), festival, actualités (exemples), navigation.')
  process.exit(0)
}

// `payload run` attend la fin du module : on utilise un await de premier niveau.
await run().catch((e) => {
  console.error(e)
  process.exit(1)
})

export type { Payload }
