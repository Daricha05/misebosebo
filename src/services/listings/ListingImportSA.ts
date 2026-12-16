/**
 * ListingImportSA — Service Applicatif : import CSV de fiches réelles.
 * Chaque ligne valide devient une fiche BROUILLON (isDemo: false) à relire et publier dans l'admin.
 * Les lignes invalides sont ignorées et listées dans le rapport (n° de ligne, colonne, motif).
 * Aucune coordonnée n'est déduite : lat / lng ne sont importées que si elles figurent dans le fichier.
 */
import type { Payload } from 'payload'
import type { Listing } from '@/payload-types'
import { isListingType } from '@/i18n/listingTypes'
import { PhoneST } from '@/services/tech/PhoneST'
import { paragraphs } from '@/utilities/lexical'
import { parseCsv } from '@/utilities/csv'
import { ListingSM } from './ListingSM'

export const IMPORT_COLUMNS = [
  'type', 'sub', 'title_fr', 'title_en', 'title_mg', 'excerpt_fr', 'excerpt_en', 'excerpt_mg', 'description_fr',
  'town', 'address_fr', 'phone', 'whatsapp', 'email', 'website', 'facebook', 'lat', 'lng',
  'hours_fr', 'price', 'amenities', 'rate_from', 'currency', 'booking_url', 'duration_fr', 'provider', 'craft_fr',
] as const
const REQUIRED = ['type', 'title_fr', 'excerpt_fr'] as const

export type ImportIssue = { line: number; column: string; message: string }
export type ImportReport = { total: number; created: { line: number; id: number | null; title: string }[]; errors: ImportIssue[]; unknownColumns: string[] }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_RE = /^https?:\/\/\S+$/i

export const ListingImportSA = {
  async run(csv: string, { dryRun = false, payload }: { dryRun?: boolean; payload?: Payload } = {}): Promise<ImportReport> {
    const { headers, rows } = parseCsv(csv)
    const report: ImportReport = { total: rows.length, created: [], errors: [], unknownColumns: headers.filter((h) => !(IMPORT_COLUMNS as readonly string[]).includes(h)) }
    for (const col of REQUIRED) if (!headers.includes(col)) report.errors.push({ line: 1, column: col, message: 'colonne obligatoire absente' })
    if (report.errors.length) return report

    const [taxonomies, existing] = await Promise.all([ListingSM.taxonomies(payload), ListingSM.existingTitles(payload)])
    const seen = new Set<string>()

    for (const { line, values: v } of rows) {
      const errs: ImportIssue[] = []
      const err = (column: string, message: string) => errs.push({ line, column, message })

      for (const col of REQUIRED) if (!v[col]) err(col, 'obligatoire')
      const type = v.type?.toLowerCase()
      if (type && !isListingType(type)) err('type', `inconnu « ${v.type} » (place, restaurant, stay, activity, artisan)`)

      const titleKey = v.title_fr?.toLowerCase()
      if (titleKey && (existing.has(titleKey) || seen.has(titleKey))) err('title_fr', 'une fiche porte déjà ce titre')
      if (v.title_fr?.length > 120) err('title_fr', '120 caractères max.')
      if (v.excerpt_fr?.length > 300) err('excerpt_fr', '300 caractères max.')

      let sub: number | undefined
      if (v.sub && isListingType(type)) {
        sub = taxonomies.find((t) => t.kind === 'sub' && t.listingType === type && t.key === v.sub)?.id
        if (!sub) err('sub', `sous-catégorie « ${v.sub} » inconnue pour le type ${type} (voir Annuaire › Taxonomies)`)
      }

      const amenities: number[] = []
      for (const key of (v.amenities || '').split('|').map((s) => s.trim()).filter(Boolean)) {
        const id = taxonomies.find((t) => t.kind === 'amenity' && t.key === key)?.id
        if (id) amenities.push(id)
        else err('amenities', `équipement « ${key} » inconnu`)
      }

      const num = (col: string, min: number, max: number) => {
        if (!v[col]) return undefined
        const n = Number(v[col].replace(',', '.'))
        if (!Number.isFinite(n) || n < min || n > max) {
          err(col, `nombre attendu entre ${min} et ${max}`)
          return undefined
        }
        return n
      }
      const lat = num('lat', -90, 90)
      const lng = num('lng', -180, 180)
      if ((v.lat && !v.lng) || (!v.lat && v.lng)) err(v.lat ? 'lng' : 'lat', 'lat et lng vont ensemble')
      const rateFrom = num('rate_from', 0, 1e9)

      const phone = v.phone ? PhoneST.normalize(v.phone) : null
      if (v.phone && !phone) err('phone', `numéro invalide « ${v.phone} »`)
      const whatsapp = v.whatsapp ? PhoneST.normalize(v.whatsapp) : null
      if (v.whatsapp && !whatsapp) err('whatsapp', `numéro invalide « ${v.whatsapp} »`)
      if (v.email && !EMAIL_RE.test(v.email)) err('email', 'adresse invalide')
      for (const col of ['website', 'facebook', 'booking_url']) if (v[col] && !URL_RE.test(v[col])) err(col, 'URL attendue (https://…)')
      if (v.price && !['1', '2', '3'].includes(v.price)) err('price', '1, 2 ou 3')
      if (v.currency && !['MGA', 'EUR', 'USD'].includes(v.currency.toUpperCase())) err('currency', 'MGA, EUR ou USD')

      if (errs.length) {
        report.errors.push(...errs)
        continue
      }
      seen.add(titleKey)

      const t = type as Listing['type']
      const data: Parameters<typeof ListingSM.createDraft>[0] = {
        title: v.title_fr,
        type: t,
        sub,
        excerpt: v.excerpt_fr,
        ...(v.description_fr ? { description: paragraphs(v.description_fr) as never } : {}),
        town: v.town || null,
        address: v.address_fr || null,
        phone,
        whatsapp,
        email: v.email || null,
        website: v.website || null,
        facebook: v.facebook || null,
        ...(lat != null && lng != null ? { geo: { lat, lng } } : {}),
        isDemo: false,
        ...(t === 'restaurant' ? { restaurant: { hours: v.hours_fr || null, priceRange: (v.price || null) as '1' | '2' | '3' | null } } : {}),
        ...(t === 'stay' ? { stay: { amenities, rateFrom: rateFrom ?? null, currency: ((v.currency || 'MGA').toUpperCase()) as 'MGA', bookingUrl: v.booking_url || null } } : {}),
        ...(t === 'activity' ? { activity: { duration: v.duration_fr || null, provider: v.provider || null } } : {}),
        ...(t === 'artisan' ? { artisan: { craft: v.craft_fr || null } } : {}),
      }

      if (dryRun) {
        report.created.push({ line, id: null, title: v.title_fr })
        continue
      }
      try {
        const doc = await ListingSM.createDraft(data, undefined, payload)
        for (const l of ['en', 'mg'] as const) {
          const tr = { ...(v[`title_${l}`] ? { title: v[`title_${l}`] } : {}), ...(v[`excerpt_${l}`] ? { excerpt: v[`excerpt_${l}`] } : {}) }
          if (Object.keys(tr).length) await ListingSM.translateDraft(doc.id, l, tr, undefined, payload)
        }
        report.created.push({ line, id: doc.id, title: v.title_fr })
      } catch (e) {
        report.errors.push({ line, column: '—', message: e instanceof Error ? e.message : String(e) })
      }
    }
    return report
  },
}
