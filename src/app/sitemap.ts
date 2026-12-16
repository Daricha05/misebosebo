/**
 * /sitemap.xml multilingue (M4) : une entrée par page publique et par langue, avec ses équivalents FR / EN / MG (hreflang).
 * Contenus de démonstration exclus. Recalculé à chaque demande (le contenu vient du back-office).
 */
import type { MetadataRoute } from 'next'
import { LOCALE_CODES } from '@/i18n/locales'
import { EXPLORE_SEGMENT } from '@/i18n/listingTypes'
import { ContentSM } from '@/services/content/ContentSM'
import { docPath } from '@/utilities/preview'
import { absoluteUrl, languageAlternates } from '@/utilities/seo'

export const dynamic = 'force-dynamic'

/** Chemin sans préfixe de langue (`/fr/listing/x` → `/listing/x`, `/fr` → ``). */
const unprefixed = (collection: string, slug: string) => docPath(collection, slug, 'fr').replace(/^\/fr/, '')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const docs = await ContentSM.sitemapDocs()
  const routes: { path: string; lastModified?: string; priority: number }[] = [
    ...docs.map((d) => ({
      path: unprefixed(d.collection, d.slug),
      lastModified: d.updatedAt,
      priority: d.collection === 'pages' ? (d.slug === 'home' ? 1 : 0.8) : 0.6,
    })),
    // Pages de liste qui ne sont pas des documents
    { path: '/map', priority: 0.7 },
    { path: '/news', priority: 0.7 },
    ...Object.values(EXPLORE_SEGMENT).map((seg) => ({ path: `/explore/${seg}`, priority: 0.8 })),
  ]
  return routes.flatMap((r) =>
    LOCALE_CODES.map((l) => ({
      url: absoluteUrl(`/${l}${r.path}`),
      lastModified: r.lastModified ? new Date(r.lastModified) : undefined,
      priority: r.priority,
      alternates: { languages: languageAlternates(r.path) },
    })),
  )
}
