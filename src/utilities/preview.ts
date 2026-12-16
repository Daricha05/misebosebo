import { DEFAULT_LOCALE } from '@/i18n/locales'

/** Chemin public d'un document, utilisé par le front, la Live Preview et le bouton « Aperçu » de l'admin. */
export const docPath = (collection: string, slug?: string | null, locale?: string | null) => {
  const l = locale || DEFAULT_LOCALE
  if (!slug) return `/${l}`
  switch (collection) {
    case 'pages':
      return slug === 'home' ? `/${l}` : `/${l}/${slug}`
    case 'posts':
      return `/${l}/news/${slug}`
    case 'listings':
      return `/${l}/listing/${slug}`
    case 'events':
      return `/${l}/events/${slug}`
    case 'artists':
      return `/${l}/artists/${slug}`
    default:
      return `/${l}`
  }
}

export const previewUrl = (collection: string, slug?: string | null, locale?: string | null) => {
  const path = docPath(collection, slug, locale)
  const params = new URLSearchParams({ path, secret: process.env.PREVIEW_SECRET || '' })
  return `/next/preview?${params.toString()}`
}
