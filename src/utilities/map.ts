/** Préparation des données de la carte (côté serveur) : points vérifiés + libellés venant de `ui-labels`. */
import type { Locale } from '@/i18n/locales'
import type { Listing } from '@/payload-types'
import type { MapLabels, MapPoint } from '@/components/map'
import { directionsUrl } from '@/services/tech/PhoneST'
import { docPath } from '@/utilities/preview'

/** Seules les fiches avec latitude ET longitude deviennent des points ; le lien « Itinéraire » est généré ici. */
export const mapPoints = (items: Listing[], locale: Locale): MapPoint[] =>
  items.flatMap((d) => {
    const lat = d.geo?.lat
    const lng = d.geo?.lng
    if (lat == null || lng == null) return []
    return [{ id: d.id, lat, lng, title: d.title, type: d.type, town: d.town, excerpt: d.excerpt, href: docPath('listings', d.slug, locale), dir: directionsUrl(lat, lng)! }]
  })

export const mapLabels = (ui: Record<string, string | null | undefined>): MapLabels => ({
  results: ui.results ?? '',
  viewDetails: ui.viewDetails ?? '',
  directions: ui.directions ?? '',
  mapArea: ui.mapArea ?? '',
  mapAreaReset: ui.mapAreaReset ?? '',
  mapEmpty: ui.mapEmpty ?? '',
})
