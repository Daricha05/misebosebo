/**
 * TripSA — Service Applicatif « Mon voyage » : les favoris sont stockés côté navigateur (localStorage) ;
 * le serveur ne fait que renvoyer les fiches publiées correspondant aux identifiants reçus.
 */
import { isLocale } from '@/i18n/locales'
import type { Listing } from '@/payload-types'
import { ContentSM } from '@/services/content/ContentSM'

const MAX_ITEMS = 60

export const TripSA = {
  /** Garde des identifiants entiers positifs, sans doublon, dans la limite de MAX_ITEMS. */
  parseIds(raw: unknown): number[] {
    const list = Array.isArray(raw) ? raw : String(raw ?? '').split(',')
    const ids = list.map((x) => Number(x)).filter((n) => Number.isInteger(n) && n > 0)
    return [...new Set(ids)].slice(0, MAX_ITEMS)
  },

  /** Fiches publiées, dans l'ordre où elles ont été enregistrées. */
  async listings(rawIds: unknown, locale: string): Promise<Listing[]> {
    const ids = TripSA.parseIds(rawIds)
    if (!ids.length || !isLocale(locale)) return []
    const docs = await ContentSM.listings({ locale, ids, limit: ids.length })
    const byId = new Map(docs.map((d) => [d.id, d]))
    return ids.map((id) => byId.get(id)).filter((d): d is Listing => Boolean(d))
  },
}
