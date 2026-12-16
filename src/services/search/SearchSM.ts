/**
 * SearchSM — Service Métier : lecture de l'index de recherche (collection `search` du plugin).
 */
import type { Where } from 'payload'
import type { Locale } from '@/i18n/locales'
import type { Search } from '@/payload-types'
import { getPayloadClient } from '@/services/content/ContentSM'

export const SearchSM = {
  /** Chaque mot doit apparaître dans le texte normalisé de la langue demandée. */
  async find(words: string[], locale: Locale, limit: number): Promise<Search[]> {
    const payload = await getPayloadClient()
    const and: Where[] = words.map((w) => ({ searchText: { contains: w } }))
    const r = await payload.find({
      collection: 'search',
      where: { and },
      locale,
      fallbackLocale: 'fr',
      sort: ['priority', 'title'],
      limit,
      depth: 1,
      overrideAccess: false,
    })
    return r.docs
  },
}
