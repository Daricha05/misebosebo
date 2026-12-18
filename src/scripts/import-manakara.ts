/**
 * Contenus « Manakara » → BROUILLONS à relire puis publier dans l'admin.
 *
 *   npx payload run src/scripts/import-manakara.ts dry-run       vérification seule (rien n'est écrit)
 *   npx payload run src/scripts/import-manakara.ts               import (base locale)
 *   npx payload run src/scripts/import-manakara.ts publish       idem, mais publie l'article et la section du guide
 *   node scripts/prod-run.mjs src/scripts/import-manakara.ts     import en production
 *
 * Source : manakara-316.info (consulté le 18/12/2026), textes reformulés. Ce site indique lui-même que certaines
 * fiches sont « à vérifier auprès de l'établissement » : chaque fiche reste en BROUILLON, sans photo (photo
 * obligatoire pour publier). Coordonnées GPS reprises seulement quand la source les publie (© OpenStreetMap).
 * Les numéros d'urgence (« à vérifier » à la source) ne sont pas repris.
 *
 * Ce que fait le script (relançable sans doublon : rien n'est recréé si le slug existe déjà) :
 *  - 9 fiches brouillon (lieux, hébergements, restaurants, activité) en FR + EN ;
 *  - un article brouillon « Le fady de la mer à Manakara » (FR + EN) ;
 *  - une section « Manakara : bon à savoir » dans le bloc Guide de la page « guide » (nouvelle version brouillon :
 *    la page en ligne ne change pas avant « Publier »).
 *  Le malgache reprend le français tant qu'il n'est pas traduit dans l'admin.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const args = process.argv.slice(2)
const dryRun = args.some((a) => /^-*dry-run$/.test(a))
const publish = args.some((a) => /^-*publish$/.test(a))
type L2 = { fr: string; en: string }

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* ------------------------------------------------------------ fiches */
type Item = {
  title: string
  type: 'place' | 'restaurant' | 'stay' | 'activity'
  excerpt: L2
  address?: string
  phone?: string
  email?: string
  geo?: { lat: number; lng: number }
  specialties?: L2
}

const LISTINGS: Item[] = [
  {
    title: 'Trou du Commissaire',
    type: 'place',
    excerpt: {
      fr: 'Bassin naturel au sud de Manakara, en partie protégé par une barrière de corail : l’endroit conseillé pour se baigner, à environ 6 km de la ville.',
      en: 'Natural pool south of Manakara, partly sheltered by a coral reef: the recommended place to swim, about 6 km from town.',
    },
    address: 'Sud de Manakara, secteur de Manakara Be',
  },
  {
    title: 'Plage de Manakara Be',
    type: 'place',
    excerpt: {
      fr: 'La plage de la ville, face à l’océan Indien. Baignade déconseillée devant la ville (rouleaux et courants).',
      en: 'The town beach, facing the Indian Ocean. Swimming off the town is not advised (strong waves and currents).',
    },
  },
  {
    title: 'Terrain de motocross MX316',
    type: 'activity',
    excerpt: {
      fr: 'Circuit de motocross en terre rouge et sable, avec de nombreux sauts : entraînements et manches du championnat de Madagascar.',
      en: 'Red-earth and sand motocross track with many jumps: training sessions and rounds of the Madagascar championship.',
    },
  },
  {
    title: 'Eden Sidi',
    type: 'stay',
    excerpt: {
      fr: 'Établissement hôtelier dans un cadre naturel, du côté du canal des Pangalanes.',
      en: 'Hotel set in natural surroundings, near the Pangalanes Canal.',
    },
    address: 'Ambinagny Loharano',
    phone: '032 40 289 02',
    geo: { lat: -22.1452, lng: 48.00546 },
  },
  {
    title: 'Soleilune',
    type: 'stay',
    excerpt: {
      fr: 'Établissement touristique entre le canal des Pangalanes et l’océan Indien.',
      en: 'Tourist establishment between the Pangalanes Canal and the Indian Ocean.',
    },
    address: 'Ambinanimaty, Antsary',
  },
  {
    title: 'Hôtel H1 Manakara',
    type: 'stay',
    excerpt: {
      fr: 'Chambres climatisées ou ventilées avec salle de bain, restaurant, bar, piscine et réception ouverte 24 h/24.',
      en: 'Air-conditioned or fan rooms with private bathroom, restaurant, bar, pool and 24-hour reception.',
    },
    address: 'Lot IM 23, Andranovato',
    phone: '033 72 136 73',
    email: 'hotelh1mnk@gmail.com',
  },
  {
    title: 'Hôtel de Manakara',
    type: 'stay',
    excerpt: { fr: 'Hôtel du quartier d’Ambalakaza Nord, à Manakara.', en: 'Hotel in the Ambalakaza Nord district of Manakara.' },
    address: '2K 263, Ambalakaza Nord',
    phone: '+261 34 67 853 50',
    geo: { lat: -22.14436, lng: 48.00798 },
  },
  {
    title: 'Magneva Hôtel',
    type: 'stay',
    excerpt: {
      fr: 'Chambres et bungalows dans un jardin tropical, avec restaurant, bar, piscine extérieure et parking.',
      en: 'Rooms and bungalows in a tropical garden, with restaurant, bar, outdoor pool and parking.',
    },
    address: 'Villa Tahirisoa, Mahavelo',
    phone: '+261 34 17 166 35',
    geo: { lat: -22.13746, lng: 47.99998 },
  },
  {
    title: 'La Cabana Beach',
    type: 'restaurant',
    excerpt: {
      fr: 'Bar-restaurant en bord de mer, pour prendre un verre face à l’océan.',
      en: 'Seaside bar-restaurant for a drink facing the ocean.',
    },
  },
  {
    title: 'Les Délices Manakara',
    type: 'restaurant',
    excerpt: {
      fr: 'Restaurant et hébergement à Ambalakazaha Sud, avec une annexe au bord du canal à Manakara Be.',
      en: 'Restaurant and lodging in Ambalakazaha Sud, with an annex on the canal side in Manakara Be.',
    },
    address: 'Lot 1H11, Ambalakazaha Sud',
    phone: '034 69 377 97',
    email: 'hoteldelices@gmail.com',
    specialties: {
      fr: 'Fruits de mer, poissons, spécialités malgaches et plats internationaux',
      en: 'Seafood, fish, Malagasy specialities and international dishes',
    },
  },
]

/* ------------------------------------------------------------ article */
type Node = ['h2' | 'p', string]
const lexical = (nodes: Node[]) => ({
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: 'ltr',
    children: nodes.map(([tag, text]) => ({
      ...(tag === 'h2' ? { type: 'heading', tag: 'h2' } : { type: 'paragraph', textFormat: 0, textStyle: '' }),
      format: '', indent: 0, version: 1, direction: 'ltr',
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const ARTICLE = {
  slug: 'le-fady-de-la-mer-a-manakara',
  title: { fr: 'Le fady de la mer à Manakara', en: 'The sea fady of Manakara' },
  excerpt: {
    fr: 'Ingahibe Sola, gardien des eaux, et les interdits liés à la plage : ce qu’il faut savoir pour respecter les traditions locales.',
    en: 'Ingahibe Sola, guardian of the waters, and the taboos linked to the beach: what to know to respect local traditions.',
  },
  content: {
    fr: [
      ['p', 'À Manakara, la mer fait vivre la ville — pêche, commerce, tourisme — mais elle tient aussi une place dans les croyances anciennes. Pour une partie des habitants, l’océan n’est pas un espace ordinaire : il se respecte.'],
      ['h2', 'Ingahibe Sola, gardien des eaux'],
      ['p', 'Selon une tradition rapportée par la presse malgache, la mer de Manakara est un lieu sacré (manan-jina), placé sous la protection d’un esprit appelé Ingahibe Sola, le tompon’ny rano, « maître des eaux ». Enfreindre les règles ancestrales qui l’entourent est un ota fady, une transgression.'],
      ['h2', 'Les interdits liés à la plage'],
      ['p', 'La viande de porc (henan-kisoa) : ne pas en apporter sur la plage, ni se baigner après en avoir mangé.'],
      ['p', 'Les vêtements rouges (lamba mena) : ne pas en porter près de la mer, là où l’interdit est respecté.'],
      ['p', 'Les marmites noires (vilany mainty) : ne pas en apporter sur le littoral concerné.'],
      ['p', 'Ces pratiques et leur interprétation varient selon les familles et les communautés : en cas de doute, demandez aux habitants, surtout avant toute activité sur un lieu considéré comme sacré.'],
      ['h2', 'Croyance et sécurité'],
      ['p', 'La côte de Manakara est réputée dangereuse pour la baignade : vagues puissantes et courants difficiles à prévoir. Certains récits attribuent les noyades à une transgression des fady ; mais respecter les interdits ne remplace jamais la prudence. Devant la ville, mieux vaut ne pas se baigner : l’anse abritée du Trou du Commissaire, à environ 6 km au sud, est plus sûre.'],
      ['h2', 'Un patrimoine transmis oralement'],
      ['p', 'Le fady de la mer dit le lien qu’entretiennent certaines familles de Manakara avec leur environnement. Le connaître, c’est mieux comprendre la ville — et la visiter avec respect.'],
      ['p', 'Sources : Midi Madagasikara et Tia Tanindrazana, cités par manakara-316.info.'],
    ] as Node[],
    en: [
      ['p', 'In Manakara the sea keeps the town alive — fishing, trade, tourism — but it also holds a place in old beliefs. For some residents the ocean is no ordinary space: it must be respected.'],
      ['h2', 'Ingahibe Sola, guardian of the waters'],
      ['p', 'According to a tradition reported by the Malagasy press, the sea at Manakara is a sacred place (manan-jina), protected by a spirit called Ingahibe Sola, the tompon’ny rano or “master of the waters”. Breaking the ancestral rules around it is an ota fady, a transgression.'],
      ['h2', 'The beach taboos'],
      ['p', 'Pork (henan-kisoa): do not bring it to the beach, and do not swim after eating it.'],
      ['p', 'Red clothing (lamba mena): do not wear it near the sea where the taboo is observed.'],
      ['p', 'Black cooking pots (vilany mainty): do not bring them onto the shore concerned.'],
      ['p', 'These practices and their meaning vary between families and communities: when in doubt, ask local people, especially before any activity at a place considered sacred.'],
      ['h2', 'Belief and safety'],
      ['p', 'The Manakara coast is known to be dangerous for swimming: powerful waves and unpredictable currents. Some stories blame drownings on broken taboos, but respecting the fady never replaces caution. Avoid swimming off the town: the sheltered cove of the Trou du Commissaire, about 6 km south, is safer.'],
      ['h2', 'A heritage passed down orally'],
      ['p', 'The sea fady shows the bond some Manakara families keep with their environment. Knowing it helps you understand the town — and visit it with respect.'],
      ['p', 'Sources: Midi Madagasikara and Tia Tanindrazana, cited by manakara-316.info.'],
    ] as Node[],
  },
}

/* ------------------------------------------------------ section du guide */
const GUIDE_SECTION = {
  anchor: 'manakara',
  icon: 'waves',
  title: { fr: 'Manakara : bon à savoir', en: 'Manakara: good to know' },
  items: [
    {
      icon: 'waves',
      title: { fr: 'Baignade', en: 'Swimming' },
      text: {
        fr: 'Déconseillée devant la ville (rouleaux et courants). Préférez l’anse abritée du Trou du Commissaire, à environ 6 km au sud.',
        en: 'Not advised off the town (strong waves and currents). Prefer the sheltered cove of the Trou du Commissaire, about 6 km south.',
      },
    },
    {
      icon: 'sun',
      title: { fr: 'Saisons', en: 'Seasons' },
      text: {
        fr: 'Saison sèche d’avril à octobre ; saison cyclonique de fin décembre à mi-avril.',
        en: 'Dry season from April to October; cyclone season from late December to mid-April.',
      },
    },
    {
      icon: 'heart',
      title: { fr: 'Fady de la mer', en: 'Sea fady' },
      text: {
        fr: 'Sur les plages où l’interdit est respecté : ni viande de porc, ni vêtements rouges, ni marmites noires. Renseignez-vous auprès des habitants.',
        en: 'On beaches where the taboo is observed: no pork, no red clothing, no black cooking pots. Ask local people.',
      },
    },
    {
      icon: 'leaf',
      title: { fr: 'Produits de saison', en: 'In season' },
      text: {
        fr: 'Le litchi, de novembre à janvier, vendu en abondance au bord des routes. Le Fitovinagny produit aussi girofle, poivre et café.',
        en: 'Lychees, from November to January, sold everywhere along the roads. Fitovinagny also grows cloves, pepper and coffee.',
      },
    },
    {
      icon: 'info',
      title: { fr: 'Radios locales', en: 'Local radio' },
      text: { fr: 'Radio Ravinala (97,6 MHz) et Radio Zanagasy (102,8 MHz).', en: 'Radio Ravinala (97.6 MHz) and Radio Zanagasy (102.8 MHz).' },
    },
  ],
}
const guideSection = (l: keyof L2) => ({
  anchor: GUIDE_SECTION.anchor,
  icon: GUIDE_SECTION.icon,
  title: GUIDE_SECTION.title[l],
  items: GUIDE_SECTION.items.map((it) => ({ icon: it.icon, title: it.title[l], text: it.text[l] })),
})

/* -------------------------------------------------------------- import */
const payload = await getPayload({ config })
const log = (s: string) => console.log(`${dryRun ? '[vérification] ' : ''}${s}`)
const exists = async (collection: 'listings' | 'posts', slug: string) =>
  (await payload.find({ collection, where: { slug: { equals: slug } }, draft: true, limit: 1, depth: 0 })).docs[0]

// 1. Fiches (toujours en brouillon : la photo est obligatoire pour publier)
for (const it of LISTINGS) {
  const slug = slugify(it.title)
  if (await exists('listings', slug)) {
    log(`  = fiche existante : ${it.title}`)
    continue
  }
  if (dryRun) {
    log(`  + fiche brouillon (${it.type}) : ${it.title}${it.geo ? ' (GPS)' : ''}`)
    continue
  }
  const doc = await payload.create({
    collection: 'listings',
    locale: 'fr',
    draft: true,
    data: {
      _status: 'draft', title: it.title, slug, generateSlug: false, type: it.type, excerpt: it.excerpt.fr, town: 'Manakara', isDemo: false,
      ...(it.address ? { address: it.address } : {}),
      ...(it.phone ? { phone: it.phone } : {}),
      ...(it.email ? { email: it.email } : {}),
      ...(it.geo ? { geo: it.geo } : {}),
      ...(it.specialties ? { restaurant: { specialties: it.specialties.fr } } : {}),
    } as never,
  })
  await payload.update({
    collection: 'listings', id: doc.id, locale: 'en', draft: true,
    data: { _status: 'draft', excerpt: it.excerpt.en, ...(it.specialties ? { restaurant: { specialties: it.specialties.en } } : {}) } as never,
  })
  log(`  + fiche brouillon (${it.type}) : ${it.title} (#${doc.id})${it.geo ? ' (GPS)' : ''}`)
}

// 2. Article
const status = publish ? 'published' : 'draft'
const statusLabel = publish ? 'publié' : 'brouillon'
if (await exists('posts', ARTICLE.slug)) {
  log(`  = article existant : ${ARTICLE.title.fr}`)
} else if (dryRun) {
  log(`  + article ${statusLabel} : ${ARTICLE.title.fr}`)
} else {
  const cat = (await payload.find({ collection: 'categories', where: { slug: { equals: 'destination' } }, limit: 1, depth: 0 })).docs[0]
  const doc = await payload.create({
    collection: 'posts',
    locale: 'fr',
    draft: !publish,
    data: {
      _status: status, title: ARTICLE.title.fr, slug: ARTICLE.slug, generateSlug: false, excerpt: ARTICLE.excerpt.fr,
      content: lexical(ARTICLE.content.fr), isDemo: false, publishedAt: new Date().toISOString(), ...(cat ? { category: cat.id } : {}),
    } as never,
  })
  await payload.update({
    collection: 'posts', id: doc.id, locale: 'en', draft: !publish,
    data: { _status: status, title: ARTICLE.title.en, excerpt: ARTICLE.excerpt.en, content: lexical(ARTICLE.content.en) } as never,
  })
  log(`  + article ${statusLabel} : ${ARTICLE.title.fr} (#${doc.id})`)
}

// 3. Section du guide (ajoutée, ou remplacée si le script est relancé)
const guide = (await payload.find({ collection: 'pages', where: { slug: { equals: 'guide' } }, draft: true, limit: 1, depth: 0 })).docs[0]
if (!guide) {
  log('  ! page « guide » introuvable : section non ajoutée')
} else if (dryRun) {
  log(`  + section « ${GUIDE_SECTION.title.fr} » dans la page Guide (${statusLabel})`)
} else {
  for (const l of ['fr', 'en'] as const) {
    const page = await payload.findByID({ collection: 'pages', id: guide.id, locale: l, draft: true, depth: 0 })
    const layout = (page.layout ?? []).map((b) => {
      if (b.blockType !== 'guide') return b
      const sections = b.sections ?? []
      const i = sections.findIndex((s) => s.anchor === GUIDE_SECTION.anchor)
      const prev = i >= 0 ? sections[i] : undefined
      const next = { ...guideSection(l), ...(prev?.id ? { id: prev.id } : {}), items: guideSection(l).items.map((it, j) => ({ ...it, ...(prev?.items?.[j]?.id ? { id: prev.items[j].id } : {}) })) }
      return { ...b, sections: i >= 0 ? sections.map((s, k) => (k === i ? next : s)) : [...sections, next] }
    })
    if (!layout.some((b) => b.blockType === 'guide')) {
      log('  ! la page « guide » n’a pas de bloc Guide : section non ajoutée')
      break
    }
    await payload.update({ collection: 'pages', id: guide.id, locale: l, draft: !publish, data: { _status: status, layout } as never })
  }
  log(`  + section « ${GUIDE_SECTION.title.fr} » dans la page Guide (${statusLabel})`)
}

console.log(`
${dryRun ? 'Rien n’a été écrit.' : 'Terminé.'} À faire dans l'admin :
  1. Annuaire → fiches brouillon : vérifier auprès de chaque établissement (téléphone, adresse), ajouter une photo, compléter le GPS, publier.
  2. Actualités → « Le fady de la mer à Manakara » : relire, ajouter une image de couverture, traduire en malgache, publier.
  3. Pages → Guide : relire la section « Manakara : bon à savoir » (FR / EN, MG à traduire), publier.`)
process.exit(0)
