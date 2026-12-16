/**
 * Types de fiches : liste fixe, car chaque type pilote ses champs propres (onglet « Détails »),
 * son URL /explore/[segment] et sa couleur sur la carte.
 * Les libellés affichés (FR / EN / MG), sous-catégories et équipements sont dans la collection `taxonomies`.
 */
export const LISTING_TYPES = [
  { label: 'Lieu à découvrir', value: 'place' },
  { label: 'Restaurant', value: 'restaurant' },
  { label: 'Hébergement', value: 'stay' },
  { label: 'Activité', value: 'activity' },
  { label: 'Artisan', value: 'artisan' },
] as const

export type ListingType = (typeof LISTING_TYPES)[number]['value']
export const LISTING_TYPE_VALUES = LISTING_TYPES.map((t) => t.value) as ListingType[]
export const isListingType = (v: unknown): v is ListingType => LISTING_TYPE_VALUES.includes(v as ListingType)

/** Icône et couleur (carte) de chaque type : éléments visuels, pas des textes. */
export const TYPE_ICON: Record<ListingType, string> = { place: 'mountain', restaurant: 'utensils', stay: 'bed', activity: 'compass', artisan: 'scissors' }

/** Segment d'URL /explore/[segment] ↔ type de fiche */
export const EXPLORE: Record<string, ListingType> = {
  places: 'place',
  restaurants: 'restaurant',
  stays: 'stay',
  activities: 'activity',
  artisans: 'artisan',
}
export const EXPLORE_SEGMENT = Object.fromEntries(Object.entries(EXPLORE).map(([seg, t]) => [t, seg])) as Record<ListingType, string>
