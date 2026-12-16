/** ListingSM — Service Métier : écriture des fiches de l'annuaire (création en brouillon, traductions). */
import type { Payload } from 'payload'
import type { Listing, Taxonomy, User } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { getPayloadClient } from '@/services/content/ContentSM'

export type ListingDraft = Partial<Listing> & Pick<Listing, 'title' | 'type'>

/** `user` : droits de l'utilisateur appliqués ; absent = script d'administration (accès complet). */
const access = (user?: User) => (user ? { overrideAccess: false, user } : { overrideAccess: true })

export const ListingSM = {
  /** Crée une fiche brouillon dans la langue de référence (français). */
  async createDraft(data: ListingDraft, user?: User, payload?: Payload) {
    const p = payload ?? (await getPayloadClient())
    return p.create({ collection: 'listings', data: { ...data, _status: 'draft' } as Listing, draft: true, locale: 'fr', ...access(user) })
  },

  /** Ajoute la traduction d'une fiche brouillon. */
  async translateDraft(id: number, locale: Locale, data: Partial<Listing>, user?: User, payload?: Payload) {
    const p = payload ?? (await getPayloadClient())
    return p.update({ collection: 'listings', id, data: { ...data, _status: 'draft' }, draft: true, locale, ...access(user) })
  },

  /** Titres français existants (détection des doublons à l'import). */
  async existingTitles(payload?: Payload): Promise<Set<string>> {
    const p = payload ?? (await getPayloadClient())
    const r = await p.find({ collection: 'listings', locale: 'fr', draft: true, limit: 5000, depth: 0, select: { title: true }, overrideAccess: true })
    return new Set(r.docs.map((d) => d.title.trim().toLowerCase()))
  },

  async taxonomies(payload?: Payload): Promise<Taxonomy[]> {
    const p = payload ?? (await getPayloadClient())
    return (await p.find({ collection: 'taxonomies', limit: 1000, depth: 0, overrideAccess: true })).docs
  },
}
