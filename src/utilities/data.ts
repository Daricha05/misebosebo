import { cache } from 'react'
import { draftMode } from 'next/headers'
import { ContentSM } from '@/services/content/ContentSM'
import { currentUser } from '@/app/(frontend)/actions'
import type { Locale } from '@/i18n/locales'
import { LISTING_TYPE_VALUES, type ListingType } from '@/i18n/listingTypes'
import type { Taxonomy } from '@/payload-types'

/** Globals mis en cache pour la durée d'une requête (layout + page). */
export const getGlobals = cache(async (locale: Locale) => {
  const g = await ContentSM.globals(locale)
  const ui = Object.fromEntries(
    Object.entries(g.ui).filter(([, v]) => typeof v === 'string'),
  ) as Record<string, string>
  return { ...g, uiMap: ui }
})

/** Contexte de lecture : utilisateur connecté et mode brouillon (Live Preview). */
export const getReadContext = cache(async () => {
  const [user, draft] = await Promise.all([currentUser(), draftMode()])
  return { user, draft: draft.isEnabled }
})

export type Taxo = {
  /** Libellé traduit de chaque type de fiche (repli : la valeur technique). */
  typeLabel: Record<ListingType, string>
  /** Sous-catégories de chaque type, dans l'ordre défini dans l'admin. */
  subs: Record<ListingType, Taxonomy[]>
}

/** Taxonomies (collection éditable) mises en cache pour la durée d'une requête. */
export const getTaxonomies = cache(async (locale: Locale): Promise<Taxo> => {
  const docs = await ContentSM.taxonomies(locale)
  const typeLabel = Object.fromEntries(LISTING_TYPE_VALUES.map((t) => [t, docs.find((d) => d.kind === 'type' && d.key === t)?.label || t])) as Taxo['typeLabel']
  const subs = Object.fromEntries(LISTING_TYPE_VALUES.map((t) => [t, docs.filter((d) => d.kind === 'sub' && d.listingType === t)])) as Taxo['subs']
  return { typeLabel, subs }
})
