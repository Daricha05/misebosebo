import type { BeforeSync } from '@payloadcms/plugin-search/types'
import { normalize } from '@/utilities/text'

/**
 * Copie dans l'index de recherche les champs utiles à l'affichage des résultats
 * et un texte normalisé (sans accents) sur lequel porte la requête.
 * `originalDoc` est déjà lu dans la langue synchronisée ; le libellé du type est ajouté
 * dans les trois langues (le plugin ne transmet pas la langue lors d'une réindexation).
 */
export const searchBeforeSync: BeforeSync = async ({ originalDoc: d, searchDoc, collectionSlug, payload, req }) => {
  const type = collectionSlug === 'listings' ? (d.type as string) : null
  let typeLabels = ''
  if (type) {
    const t = await payload.find({ collection: 'taxonomies', where: { and: [{ kind: { equals: 'type' } }, { key: { equals: type } }] }, locale: 'all', depth: 0, limit: 1, req })
    const l = t.docs[0]?.label as unknown
    typeLabels = l && typeof l === 'object' ? Object.values(l as Record<string, string>).join(' ') : String(l ?? '')
  }
  const sub = type && d.sub && typeof d.sub === 'object' ? d.sub.label : ''
  const words = [d.title, d.excerpt, d.town, d.venue, d.dateLabel, typeLabels, sub]
  return {
    ...searchDoc,
    excerpt: d.excerpt ?? null,
    slug: d.slug ?? null,
    listingType: type,
    isDemo: Boolean(d.isDemo),
    cover: typeof d.cover === 'object' && d.cover ? d.cover.id : (d.cover ?? null),
    searchText: normalize(words.filter(Boolean).join(' ')),
  }
}
