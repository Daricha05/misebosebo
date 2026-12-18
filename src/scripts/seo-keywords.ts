/**
 * Référencement : titres et descriptions SEO des pages clés + orthographe « Fitovinany » dans les textes.
 *
 *   npx payload run src/scripts/seo-keywords.ts dry-run       aperçu (rien n'est écrit)
 *   npx payload run src/scripts/seo-keywords.ts               enregistre en BROUILLON (à publier dans l'admin)
 *   npx payload run src/scripts/seo-keywords.ts publish       publie directement
 *   node scripts/prod-run.mjs src/scripts/seo-keywords.ts     en production (ajouter `publish` si voulu)
 *
 * Mots recherchés visés : Misebosebo, Manakara, festival Madagascar, Fitovinany. Le site écrit « Fitovinagny » ;
 * les internautes tapent surtout « Fitovinany » (orthographe administrative) : le premier paragraphe qui cite la
 * région devient « Fitovinagny (Fitovinany) », dans chaque langue. Relançable : rien n'est ajouté deux fois.
 *
 * Attention avec `publish` : publier une page publie aussi ses autres modifications en brouillon
 * (ex. section « Manakara : bon à savoir » du Guide).
 * Le malgache reprend les titres / descriptions SEO français tant qu'ils ne sont pas traduits dans l'admin.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const args = process.argv.slice(2)
const dryRun = args.some((a) => /^-*dry-run$/.test(a))
const publish = args.some((a) => /^-*publish$/.test(a))
type L2 = { fr: string; en: string }
type Meta = { title: L2; description: L2 }

const PAGES: Record<string, Meta> = {
  home: {
    title: { fr: 'Manakara et Fitovinany : tourisme, culture et Festival Misebosebo', en: 'Manakara & Fitovinany: travel, culture and Misebosebo Festival' },
    description: {
      fr: 'Découvrez Manakara et la région Fitovinany (Fitovinagny), au sud-est de Madagascar : plages, canal des Pangalanes, culture antemoro et Festival Misebosebo.',
      en: 'Discover Manakara and the Fitovinany region (Fitovinagny) in southeast Madagascar: beaches, the Pangalanes Canal, Antemoro culture and the Misebosebo Festival.',
    },
  },
  festival: {
    title: { fr: 'Festival Misebosebo 2026 à Manakara, Madagascar (19–23 déc.)', en: 'Misebosebo Festival 2026 in Manakara, Madagascar (19–23 Dec)' },
    description: {
      fr: 'Le grand festival du sud-est de Madagascar : concerts, carnaval, foire et traditions de la région Fitovinany. Programme, artistes et infos pratiques.',
      en: 'Southeast Madagascar’s big festival: concerts, carnival, fair and traditions of the Fitovinany region. Programme, artists and practical information.',
    },
  },
  guide: {
    title: { fr: 'Visiter Manakara : guide de voyage de la région Fitovinany', en: 'Visit Manakara: travel guide to the Fitovinany region' },
    description: {
      fr: 'Venir à Manakara en train FCE, se déplacer, dormir, se baigner en sécurité, respecter les fady : le guide pratique du sud-est de Madagascar.',
      en: 'Reach Manakara by the FCE train, get around, stay, swim safely and respect the fady: the practical guide to southeast Madagascar.',
    },
  },
  culture: {
    title: { fr: 'Culture antemoro et antanala : traditions du Fitovinany', en: 'Antemoro and Antanala culture: traditions of Fitovinany' },
    description: {
      fr: 'Sorabe, musique, fady de la mer : les traditions de Manakara et de la région Fitovinany, au sud-est de Madagascar.',
      en: 'Sorabe, music, the sea fady: the traditions of Manakara and the Fitovinany region in southeast Madagascar.',
    },
  },
}

const EVENT: Meta = {
  title: { fr: 'Festival Misebosebo 2026 : programme et artistes, Manakara', en: 'Misebosebo Festival 2026: programme and artists, Manakara' },
  description: {
    fr: 'Programme du Festival Misebosebo du 19 au 23 décembre 2026 à Manakara (Fitovinany, Madagascar) : concerts, carnaval, foire et cérémonies.',
    en: 'Programme of the Misebosebo Festival, 19–23 December 2026 in Manakara (Fitovinany, Madagascar): concerts, carnival, fair and ceremonies.',
  },
}

/* ------------------------------------------- « Fitovinagny (Fitovinany) » */
const SPELLING = 'Fitovinagny (Fitovinany)'
const PARAGRAPH_FIELDS = new Set(['lead', 'text', 'intro'])

/** Ajoute l'orthographe dans le premier paragraphe qui cite la région (renvoie le chemin modifié, ou null). */
function addSpelling(node: unknown, path = 'layout'): string | null {
  if (Array.isArray(node)) {
    for (const [i, x] of node.entries()) {
      const r = addSpelling(x, `${path}.${i}`)
      if (r) return r
    }
    return null
  }
  if (!node || typeof node !== 'object') return null
  const o = node as Record<string, unknown>
  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && PARAGRAPH_FIELDS.has(k) && v.includes('Fitovinagny') && !v.includes('Fitovinany')) {
      o[k] = v.replace('Fitovinagny', SPELLING)
      return `${path}.${k}`
    }
  }
  for (const [k, v] of Object.entries(o)) {
    if (v && typeof v === 'object') {
      const r = addSpelling(v, `${path}.${k}`)
      if (r) return r
    }
  }
  return null
}

/* -------------------------------------------------------------- import */
const payload = await getPayload({ config })
const status = publish ? 'published' : 'draft'
const log = (s: string) => console.log(`${dryRun ? '[aperçu] ' : ''}${s}`)

for (const [slug, meta] of Object.entries(PAGES)) {
  const found = (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, draft: true, limit: 1, depth: 0 })).docs[0]
  if (!found) {
    log(`! page « ${slug} » introuvable`)
    continue
  }
  for (const l of ['fr', 'en', 'mg'] as const) {
    const page = await payload.findByID({ collection: 'pages', id: found.id, locale: l, draft: true, depth: 0, fallbackLocale: false })
    const layout = structuredClone(page.layout ?? [])
    // Une seule fois par page et par langue : rien si « Fitovinany » figure déjà quelque part.
    const changed = JSON.stringify(layout).includes('Fitovinany') ? null : addSpelling(layout)
    const data: Record<string, unknown> = {}
    if (l !== 'mg') data.meta = { ...(page.meta ?? {}), title: meta.title[l], description: meta.description[l] }
    if (changed) data.layout = layout
    if (!Object.keys(data).length) continue
    log(`  ${slug} [${l}] ${data.meta ? 'titre + description SEO' : ''}${data.meta && changed ? ' · ' : ''}${changed ? `« Fitovinany » → ${changed}` : ''}`)
    if (dryRun) continue
    try {
      await payload.update({ collection: 'pages', id: found.id, locale: l, draft: !publish, data: { ...data, _status: status } as never })
    } catch (e) {
      // Publication refusée (ex. champ obligatoire pas encore traduit dans cette langue) : on garde en brouillon.
      if (!publish) throw e
      await payload.update({ collection: 'pages', id: found.id, locale: l, draft: true, data: { ...data, _status: 'draft' } as never })
      log(`    ! ${slug} [${l}] non publiable (${(e as Error).message}) : enregistré en brouillon`)
    }
  }
}

const ev = (await payload.find({ collection: 'events', where: { slug: { equals: 'festival-misebosebo' } }, draft: true, limit: 1, depth: 0 })).docs[0]
if (ev) {
  for (const l of ['fr', 'en'] as const) {
    const doc = await payload.findByID({ collection: 'events', id: ev.id, locale: l, draft: true, depth: 0, fallbackLocale: false })
    log(`  événement festival-misebosebo [${l}] titre + description SEO`)
    if (!dryRun) {
      await payload.update({
        collection: 'events', id: ev.id, locale: l, draft: !publish,
        data: { _status: status, meta: { ...(doc.meta ?? {}), title: EVENT.title[l], description: EVENT.description[l] } } as never,
      })
    }
  }
}

console.log(dryRun ? '\nRien n’a été écrit.' : `\nTerminé (${publish ? 'publié' : 'brouillon : relire puis « Publier » dans l’admin'}).`)
process.exit(0)
