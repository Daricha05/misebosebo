import type { BeforeSync } from '@payloadcms/plugin-search/types'
import { SUB_LABEL, TYPE_LABEL, subOf } from '@/i18n/dict'
import { normalize } from '@/utilities/text'

const labels = (l?: Record<string, string>) => (l ? Object.values(l).join(' ') : '')

/**
 * Copie dans l'index de recherche les champs utiles à l'affichage des résultats
 * et un texte normalisé (sans accents) sur lequel porte la requête.
 * `originalDoc` est déjà lu dans la langue synchronisée ; les libellés de type sont ajoutés
 * dans les trois langues (le plugin ne transmet pas la langue lors d'une réindexation).
 */
export const searchBeforeSync: BeforeSync = ({ originalDoc: d, searchDoc, collectionSlug }) => {
  const type = collectionSlug === 'listings' ? (d.type as string) : null
  const sub = type ? subOf(d as never) : null
  const words = [
    d.title,
    d.excerpt,
    d.town,
    d.venue,
    d.dateLabel,
    type ? labels(TYPE_LABEL[type]) : '',
    type && sub ? labels(SUB_LABEL[type]?.[sub]) : '',
  ]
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
