/**
 * Programme du Festival Misebosebo 2026 → BROUILLONS à relire puis publier dans l'admin.
 *
 *   npx payload run src/scripts/import-festival-2026.ts dry-run     vérification seule (rien n'est écrit)
 *   npx payload run src/scripts/import-festival-2026.ts             import (base locale)
 *   npx payload run src/scripts/import-festival-2026.ts publish     import + publication directe du programme
 *   node scripts/prod-run.mjs src/scripts/import-festival-2026.ts   import en production (ajouter `publish` si voulu)
 *
 * Source : site du festival (manakaramisebosebo.vercel.app, programme du 18/12/2026) — seules les séances avec un jour
 * annoncé sont reprises ; les rendez-vous « provisoires » ou « jour à confirmer » (conférences, Miss & Mister,
 * excursions, Piscine Show, reboisement) et les prix des billets ne le sont pas.
 *
 * Ce que fait le script (relançable sans créer de doublon) :
 *  - Artistes : crée les 30 artistes annoncés (nom seul : ni photo ni biographie inventées). La collection n'a pas de
 *    brouillon : ils existent tout de suite, mais ne sont reliés qu'au programme brouillon.
 *  - Lieux : crée 4 fiches BROUILLON (type « Lieu »), sans photo : à compléter (photo obligatoire) avant publication.
 *    GPS renseigné uniquement pour Lapan'ny Tanàna (coordonnées publiées par le festival).
 *  - Événement « festival-misebosebo » : enregistre le programme (FR + EN, le MG reprend le français) comme nouvelle
 *    version BROUILLON. La version publiée reste en ligne jusqu'au clic sur « Publier ».
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const args = process.argv.slice(2)
const dryRun = args.some((a) => /^-*dry-run$/.test(a))
/** `publish` : publie directement le programme (sinon : nouvelle version brouillon, la version en ligne ne change pas). */
const publish = args.some((a) => /^-*publish$/.test(a))
const status = publish ? 'published' : 'draft'
type L2 = { fr: string; en: string }

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* ------------------------------------------------------------- données */
const ARTISTS = [
  'Lola', 'Monika Njava', "Dat'Kotry", 'Théo Rakotovao',
  'Parish', 'Tinah', 'Jhaless', 'En Ligne', 'Jhonny Ka', 'Dindeur', 'Cost MC Legende', 'Edjurah', "S.B & Kenn's",
  'Naël', 'Majesty', 'Faya Ramses', 'Jasta', 'Kayo', 'Kirikou', 'Black Mamba', 'Redaja', 'Aurelien', 'Maytios',
  'Lico Kininike', 'Ckycky', 'Mec Noir', 'Nucklear', 'Duox', 'LM310', 'Lil Young',
]

const PLACES: { key: string; title: string; excerpt: L2; geo?: { lat: number; lng: number } }[] = [
  {
    key: 'stade',
    title: 'Stade municipal de Manakara',
    excerpt: {
      fr: 'Scène principale des concerts et des cérémonies du Festival Misebosebo 2026.',
      en: 'Main stage for the concerts and ceremonies of the Misebosebo Festival 2026.',
    },
  },
  {
    key: 'lapa',
    title: 'Lapan’ny Tanàna',
    excerpt: {
      fr: 'Foire économique et artisanale du Festival Misebosebo, du 19 au 22 décembre 2026 : 50 stands d’artisans, de producteurs et de coopératives du Fitovinagny.',
      en: 'Economic and craft fair of the Misebosebo Festival, 19–22 December 2026: 50 stands of Fitovinagny craftspeople, producers and cooperatives.',
    },
    // 22°08′38″ S, 48°00′40″ E (plan de la foire publié par le festival)
    geo: { lat: -22.143889, lng: 48.011111 },
  },
  {
    key: 'acum',
    title: 'A.C.U.M Tsararivotra Ambokala',
    excerpt: {
      fr: 'Lieu de la soirée VIP d’ouverture du Festival Misebosebo, le 19 décembre 2026.',
      en: 'Venue of the Misebosebo Festival opening VIP night, 19 December 2026.',
    },
  },
  {
    key: 'plage',
    title: 'Plage de Manakara Be',
    excerpt: {
      fr: 'La plage de la ville, face à l’océan Indien. Baignade déconseillée devant la ville (rouleaux et courants).',
      en: 'The town beach, facing the Indian Ocean. Swimming off the town is not advised (strong waves and currents).',
    },
  },
]

type Session = {
  time?: string // HH:MM, vide si l'horaire n'est pas annoncé
  title: L2
  venue: L2
  place?: string // clé de PLACES
  artists?: string[]
  description?: L2
}
const same = (s: string): L2 => ({ fr: s, en: s })
const STADE = { venue: same('Stade municipal'), place: 'stade' }
const LAPA = { venue: same('Lapan’ny Tanàna'), place: 'lapa' }
const PLAGE = { venue: same('Manakara Be'), place: 'plage' }
const concert = (time: string, artists: string[]): Session => ({ time, title: { fr: 'Concert', en: 'Concert' }, ...STADE, artists })

const DAYS: { date: string; title: L2; sessions: Session[] }[] = [
  {
    date: '2026-12-19',
    title: { fr: 'Ouverture', en: 'Opening day' },
    sessions: [
      {
        time: '09:00', ...STADE,
        title: { fr: 'Cérémonie d’ouverture officielle', en: 'Official opening ceremony' },
        description: { fr: 'Discours de bienvenue, levée des couleurs et début des festivités.', en: 'Welcome speeches, flag raising and start of the festivities.' },
      },
      {
        time: '10:30', ...STADE,
        title: { fr: 'Discours officiels et lancement', en: 'Official speeches and launch' },
        description: { fr: 'Allocutions des autorités et des partenaires, lancement officiel de l’édition 2026.', en: 'Addresses by the authorities and partners, official launch of the 2026 edition.' },
      },
      {
        title: { fr: 'Carnaval culturel et éducatif', en: 'Cultural and educational carnival' },
        venue: { fr: 'Artère principale, centre-ville', en: 'Main street, town centre' },
        description: {
          fr: 'Défilé dans le centre-ville. Concours : 5 prix de 300 000 Ar (déguisement éducatif, costume culturel, déguisement écologique, coopérative agricole, association).',
          en: 'Parade through the town centre. Contest: 5 prizes of 300,000 Ar (educational costume, cultural costume, ecological costume, farming cooperative, association).',
        },
      },
      {
        ...LAPA,
        title: { fr: 'Grande foire économique et artisanale', en: 'Economic and craft fair' },
        description: {
          fr: 'Du 19 au 22 décembre : 50 stands d’artisans, de producteurs et de coopératives du Fitovinagny. Réservation des stands : 034 39 097 03.',
          en: 'From 19 to 22 December: 50 stands of Fitovinagny craftspeople, producers and cooperatives. Stand booking: 034 39 097 03.',
        },
      },
      { title: { fr: 'Basket-ball (femmes et hommes)', en: 'Basketball (women and men)' }, venue: { fr: 'Stade', en: 'Stadium' } },
      {
        time: '21:00',
        title: { fr: 'Soirée VIP', en: 'VIP night' },
        venue: same('A.C.U.M Tsararivotra Ambokala'),
        place: 'acum',
        artists: ['Lola', 'Monika Njava', "Dat'Kotry", 'Théo Rakotovao'],
      },
    ],
  },
  {
    date: '2026-12-20',
    title: { fr: 'Concerts et carnaval', en: 'Concerts and carnival' },
    sessions: [
      { ...PLAGE, title: same('Sakilo Scooter') },
      concert('17:00', ['Parish', 'Tinah', 'Monika Njava', 'Jhaless', 'En Ligne']),
      {
        time: '17:00', ...LAPA,
        title: { fr: 'Remise des prix du carnaval', en: 'Carnival prize-giving' },
        description: { fr: 'Prix des meilleurs déguisements éducatifs, culturels et écologiques.', en: 'Prizes for the best educational, cultural and ecological costumes.' },
      },
      concert('21:00', ['Jhonny Ka', 'Dindeur', 'Cost MC Legende', 'Edjurah', "S.B & Kenn's"]),
    ],
  },
  {
    date: '2026-12-21',
    title: { fr: 'Concerts et sports nautiques', en: 'Concerts and water sports' },
    sessions: [
      { time: '10:00', title: same('Sakilo Posy Posy'), venue: { fr: 'Près de la Douane', en: 'Near the Douane (customs house)' } },
      { title: same('Sakilo Lakana'), venue: { fr: 'Canal des Pangalanes (la Douane)', en: 'Pangalanes Canal (the Douane)' } },
      { ...PLAGE, title: { fr: 'Tournoi de beach-volley', en: 'Beach volleyball tournament' }, description: { fr: 'Les 21 et 22 décembre.', en: 'On 21 and 22 December.' } },
      concert('17:00', ['Naël', 'Majesty', 'Faya Ramses', 'Jasta', 'Kayo']),
      concert('21:00', ['Jasta', 'Kirikou', 'Black Mamba', 'Redaja', 'Aurelien', 'Maytios']),
    ],
  },
  {
    date: '2026-12-22',
    title: { fr: 'Concerts', en: 'Concerts' },
    sessions: [
      { ...PLAGE, title: { fr: 'Tournoi de beach-volley (suite)', en: 'Beach volleyball tournament (continued)' } },
      concert('17:00', ['Lico Kininike', 'Ckycky', 'Lola']),
      concert('21:00', ['Mec Noir', 'Nucklear', 'Duox', 'LM310', 'Lil Young']),
    ],
  },
  {
    date: '2026-12-23',
    title: { fr: 'Clôture', en: 'Closing day' },
    sessions: [
      {
        time: '18:00', ...STADE,
        title: { fr: 'Cérémonie de clôture', en: 'Closing ceremony' },
        description: { fr: 'Clôture officielle, remerciements et annonce de la prochaine édition.', en: 'Official closing, thanks and announcement of the next edition.' },
      },
    ],
  },
]

/** Créneau affiché à côté de l'horaire. */
const period = (time: string | undefined, l: keyof L2) => {
  if (!time) return l === 'fr' ? 'Horaire à confirmer' : 'Time to be confirmed'
  const h = Number(time.slice(0, 2))
  if (h < 12) return l === 'fr' ? 'Matin' : 'Morning'
  if (h < 18) return l === 'fr' ? 'Après-midi' : 'Afternoon'
  return l === 'fr' ? 'Soir' : 'Evening'
}

/* -------------------------------------------------------------- import */
const payload = await getPayload({ config })
const log = (s: string) => console.log(`${dryRun ? '[vérification] ' : ''}${s}`)

const event = (
  await payload.find({ collection: 'events', where: { slug: { equals: 'festival-misebosebo' } }, draft: true, limit: 1, depth: 0, locale: 'fr' })
).docs[0]
if (!event) {
  console.error('Événement « festival-misebosebo » introuvable : lancer d’abord le seed.')
  process.exit(1)
}

// Artistes : réutilise ceux qui existent déjà (même slug)
const artistId: Record<string, number> = {}
for (const name of ARTISTS) {
  const slug = slugify(name)
  const found = (await payload.find({ collection: 'artists', where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0]
  if (found) {
    artistId[name] = found.id
    log(`  = artiste existant : ${name}`)
  } else if (dryRun) {
    artistId[name] = 0
    log(`  + artiste : ${name}`)
  } else {
    const doc = await payload.create({ collection: 'artists', locale: 'fr', data: { name, slug, generateSlug: false, isDemo: false } })
    artistId[name] = doc.id
    log(`  + artiste : ${name} (#${doc.id})`)
  }
}

// Lieux : fiches brouillon (photo à ajouter avant publication)
const placeId: Record<string, number> = {}
for (const p of PLACES) {
  const slug = slugify(p.title)
  const found = (await payload.find({ collection: 'listings', where: { slug: { equals: slug } }, draft: true, limit: 1, depth: 0 })).docs[0]
  if (found) {
    placeId[p.key] = found.id
    log(`  = fiche existante : ${p.title}`)
  } else if (dryRun) {
    placeId[p.key] = 0
    log(`  + fiche brouillon : ${p.title}${p.geo ? ' (GPS)' : ''}`)
  } else {
    const doc = await payload.create({
      collection: 'listings',
      locale: 'fr',
      draft: true,
      data: {
        _status: 'draft', title: p.title, slug, generateSlug: false, type: 'place', excerpt: p.excerpt.fr,
        address: p.title, town: 'Manakara', isDemo: false, ...(p.geo ? { geo: p.geo } : {}),
      } as never,
    })
    await payload.update({ collection: 'listings', id: doc.id, locale: 'en', draft: true, data: { _status: 'draft', excerpt: p.excerpt.en } })
    placeId[p.key] = doc.id
    log(`  + fiche brouillon : ${p.title} (#${doc.id})${p.geo ? ' (GPS)' : ''}`)
  }
}

// Programme : nouvelle version brouillon de l'événement
const program = (l: keyof L2) =>
  DAYS.map((d) => ({
    date: `${d.date}T12:00:00.000Z`,
    title: d.title[l],
    sessions: d.sessions.map((s) => ({
      period: period(s.time, l),
      time: s.time ?? '',
      title: s.title[l],
      venue: s.venue[l],
      place: s.place && placeId[s.place] ? placeId[s.place] : null,
      artists: (s.artists ?? []).map((a) => artistId[a]).filter(Boolean),
      description: s.description?.[l] ?? '',
    })),
  }))

const count = DAYS.reduce((n, d) => n + d.sessions.length, 0)
if (dryRun) {
  log(`Programme : ${DAYS.length} jours, ${count} séances — rien n'a été écrit.`)
  process.exit(0)
}

await payload.update({ collection: 'events', id: event.id, locale: 'fr', draft: !publish, data: { _status: status, program: program('fr') } })
// Version anglaise : mêmes lignes (identifiants recopiés), textes traduits
const saved = await payload.findByID({ collection: 'events', id: event.id, locale: 'fr', draft: !publish, depth: 0 })
const en = program('en').map((d, i) => ({
  ...d,
  id: saved.program?.[i]?.id,
  sessions: d.sessions.map((s, j) => ({ ...s, id: saved.program?.[i]?.sessions?.[j]?.id })),
}))
await payload.update({ collection: 'events', id: event.id, locale: 'en', draft: !publish, data: { _status: status, program: en } })

log(`Programme ${publish ? 'PUBLIÉ' : 'enregistré en BROUILLON'} : ${DAYS.length} jours, ${count} séances.`)
console.log(`
À faire dans l'admin :
  1. Agenda → Événements → Festival Misebosebo : relire le programme (FR, EN ; MG reprend le français), puis « Publier ».
  2. Annuaire → fiches brouillon (Stade municipal, Lapan’ny Tanàna, A.C.U.M, Plage de Manakara Be) : ajouter photo + GPS vérifié, publier.
  3. Agenda → Artistes : ajouter photo, discipline et liens quand les organisateurs les fournissent.`)
process.exit(0)
