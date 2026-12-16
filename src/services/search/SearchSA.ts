/**
 * SearchSA — Service Applicatif : validation de la requête, mise en forme des résultats groupés.
 */
import { isLocale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import type { Media } from '@/payload-types'
import { docPath } from '@/utilities/preview'
import { normalize } from '@/utilities/text'
import { SearchSM } from './SearchSM'

export const SEARCH_KINDS = ['pages', 'listings', 'events', 'posts'] as const
export type SearchKind = (typeof SEARCH_KINDS)[number]
export type SearchHit = { id: string; title: string; href: string; meta: string; img: string | null; isDemo: boolean }
export type SearchGroup = { kind: SearchKind; hits: SearchHit[] }

const MIN = 2
const MAX = 80

export const SearchSA = {
  async search(q: string, locale: string): Promise<SearchGroup[]> {
    if (!isLocale(locale)) return []
    const term = normalize(String(q ?? '').slice(0, MAX))
    if (term.length < MIN) return []
    const words = [...new Set(term.split(' '))].slice(0, 6)
    const [docs, taxonomies] = await Promise.all([SearchSM.find(words, locale, 40), ContentSM.taxonomies(locale)])
    const typeLabel = (t: string) => taxonomies.find((x) => x.kind === 'type' && x.key === t)?.label ?? ''

    const groups = new Map<SearchKind, SearchHit[]>()
    for (const d of docs) {
      const kind = d.doc.relationTo as SearchKind
      if (!d.slug || !d.title) continue
      const type = d.listingType ?? ''
      const cover = typeof d.cover === 'object' ? (d.cover as Media | null) : null
      const hit: SearchHit = {
        id: `${kind}-${typeof d.doc.value === 'object' ? d.doc.value.id : d.doc.value}`,
        title: d.title,
        href: docPath(kind, d.slug, locale),
        meta: kind === 'listings' ? typeLabel(type) : (d.excerpt ?? '').slice(0, 90),
        img: cover?.sizes?.thumb?.url || cover?.url || null,
        isDemo: Boolean(d.isDemo),
      }
      if (!groups.has(kind)) groups.set(kind, [])
      groups.get(kind)!.push(hit)
    }
    return SEARCH_KINDS.filter((k) => groups.has(k)).map((kind) => ({ kind, hits: groups.get(kind)!.slice(0, 8) }))
  },
}
