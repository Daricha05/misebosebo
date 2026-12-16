/**
 * Plugin SEO officiel : fournit les boutons « Générer » des champs `meta` (titre, description, image, aperçu Google).
 * Les champs eux-mêmes sont déclarés dans src/collections/content.ts (groupe `meta` existant, données conservées).
 */
import { seoPlugin } from '@payloadcms/plugin-seo'
import { docPath } from '@/utilities/preview'
import { absoluteUrl, clip } from '@/utilities/seo'

type Doc = {
  title?: string
  slug?: string
  excerpt?: string
  town?: string
  cover?: number | { id: number } | null
  layout?: Record<string, unknown>[]
}

const idOf = (m: unknown) => (m && typeof m === 'object' ? (m as { id: number }).id : (m as number | undefined))

/** Premier texte et première image des blocs d'une page (pages construites par blocs, sans résumé). */
const firstOf = (layout: Doc['layout'], keys: string[]) => {
  for (const b of layout ?? []) for (const k of keys) if (b[k] && (typeof b[k] !== 'string' || (b[k] as string).trim())) return b[k]
  return undefined
}

export const seo = seoPlugin({
  uploadsCollection: 'media',
  generateTitle: ({ doc }: { doc: Doc }) => [doc.title, doc.town].filter(Boolean).join(' — '),
  generateDescription: ({ doc }: { doc: Doc }) => clip(doc.excerpt || (firstOf(doc.layout, ['text', 'intro', 'lead']) as string | undefined)),
  generateImage: ({ doc }: { doc: Doc }) => idOf(doc.cover) ?? idOf(firstOf(doc.layout, ['image', 'background'])) ?? '',
  generateURL: ({ doc, collectionSlug, locale }) => absoluteUrl(docPath(collectionSlug ?? '', (doc as Doc).slug, locale)),
})
