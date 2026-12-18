/**
 * Métadonnées des pages publiques (M4) : titre, description, OpenGraph / Twitter, canonical et `hreflang` FR / EN / MG.
 * Les slugs ne sont pas traduits : une page existe à la même adresse dans les trois langues, seul le préfixe change.
 */
import type { Metadata } from 'next'
import { LOCALE_CODES, type Locale } from '@/i18n/locales'
import type { Media } from '@/payload-types'

/** URL publique du site : NEXT_PUBLIC_SERVER_URL, sinon domaine de production Vercel, sinon poste local. */
export const siteUrl = () =>
  (
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
  ).replace(/\/$/, '')
export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${siteUrl()}${path.startsWith('/') ? '' : '/'}${path}`)

/** Langue de la balise `x-default` : la racine « / » redirige les visiteurs selon leur navigateur, avec l'anglais en repli. */
export const X_DEFAULT: Locale = 'en'
const OG_LOCALE: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US', mg: 'mg_MG' }

/** Adresse de chaque langue pour un chemin donné sans préfixe (`''` pour l'accueil, `/listing/x`…). */
export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(LOCALE_CODES.map((l) => [l, absoluteUrl(`/${l}${path}`)])),
  'x-default': absoluteUrl(`/${X_DEFAULT}${path}`),
})

/** Texte brut court pour les descriptions (160 caractères, coupé sur un mot). */
export const clip = (text: string | null | undefined, max = 160) => {
  const t = (text ?? '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 30))}…`
}

/** Image de partage : la taille « card » (900 px) suffit pour OpenGraph et pèse bien moins que l'original. */
const ogImage = (m: unknown, fallbackAlt: string) => {
  if (!m || typeof m !== 'object') return undefined
  const media = m as Media
  const pick = media.sizes?.card?.url ? media.sizes.card : media
  if (!pick.url) return undefined
  return [{ url: absoluteUrl(pick.url), width: pick.width ?? undefined, height: pick.height ?? undefined, alt: media.alt || fallbackAlt }]
}

/**
 * Données structurées schema.org « Event » (résultats enrichis Google). Uniquement des informations saisies dans le
 * back-office : rien n'est ajouté si le champ est vide (pas de prix ni d'horaire inventés).
 */
export function eventJsonLd(o: {
  name: string
  url: string
  startDate: string
  endDate?: string | null
  description?: string | null
  image?: unknown
  venue?: string | null
  locality?: string
  performers: { name: string; url: string }[]
  organizer?: string | null
  inLanguage: Locale
}) {
  const img = ogImage(o.image, o.name)?.[0]?.url
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: o.name,
    url: absoluteUrl(o.url),
    startDate: o.startDate.slice(0, 10),
    ...(o.endDate ? { endDate: o.endDate.slice(0, 10) } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: o.inLanguage,
    ...(o.description ? { description: clip(o.description, 300) } : {}),
    ...(img ? { image: [img] } : {}),
    location: {
      '@type': 'Place',
      name: o.venue || o.locality || 'Fitovinagny',
      address: { '@type': 'PostalAddress', addressRegion: 'Fitovinagny', addressCountry: 'MG', ...(o.locality ? { addressLocality: o.locality } : {}) },
    },
    ...(o.performers.length ? { performer: o.performers.map((p) => ({ '@type': 'PerformingGroup', name: p.name, url: absoluteUrl(p.url) })) } : {}),
    ...(o.organizer ? { organizer: { '@type': 'Organization', name: o.organizer, url: siteUrl() } } : {}),
  }
}

/** Accueil : site (WebSite) et éditeur (Organization) — nom, logo et réseaux sociaux saisis dans les réglages. */
export function siteJsonLd(o: { name: string; description?: string | null; logo?: unknown; sameAs: string[]; inLanguage: Locale }) {
  const logo = o.logo && typeof o.logo === 'object' ? (o.logo as Media).url : undefined
  const org = {
    '@type': 'Organization',
    '@id': `${siteUrl()}/#organization`,
    name: o.name,
    url: siteUrl(),
    ...(logo ? { logo: absoluteUrl(logo) } : {}),
    ...(o.sameAs.length ? { sameAs: o.sameAs } : {}),
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl()}/#website`,
        name: o.name,
        url: absoluteUrl(`/${o.inLanguage}`),
        inLanguage: o.inLanguage,
        ...(o.description ? { description: clip(o.description, 300) } : {}),
        publisher: { '@id': org['@id'] },
      },
      org,
    ],
  }
}

/** Type schema.org d'une fiche de l'annuaire. */
const LISTING_SCHEMA: Record<string, string> = {
  place: 'TouristAttraction',
  activity: 'TouristAttraction',
  stay: 'LodgingBusiness',
  restaurant: 'Restaurant',
  artisan: 'LocalBusiness',
}

/** Fiche de l'annuaire (résultats enrichis / Google Maps) : uniquement les champs renseignés, jamais de valeur inventée. */
export function listingJsonLd(o: {
  type: string
  name: string
  url: string
  description?: string | null
  image?: unknown
  address?: string | null
  town?: string | null
  telephone?: string | null
  email?: string | null
  geo?: { lat?: number | null; lng?: number | null } | null
  servesCuisine?: string | null
  inLanguage: Locale
}) {
  const img = ogImage(o.image, o.name)?.[0]?.url
  const hasGeo = o.geo?.lat != null && o.geo?.lng != null
  return {
    '@context': 'https://schema.org',
    '@type': LISTING_SCHEMA[o.type] ?? 'Place',
    name: o.name,
    url: absoluteUrl(o.url),
    inLanguage: o.inLanguage,
    ...(o.description ? { description: clip(o.description, 300) } : {}),
    ...(img ? { image: [img] } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(o.address ? { streetAddress: o.address } : {}),
      ...(o.town ? { addressLocality: o.town } : {}),
      addressRegion: 'Fitovinagny',
      addressCountry: 'MG',
    },
    ...(hasGeo ? { geo: { '@type': 'GeoCoordinates', latitude: o.geo!.lat, longitude: o.geo!.lng } } : {}),
    ...(o.telephone ? { telephone: o.telephone } : {}),
    ...(o.email ? { email: o.email } : {}),
    ...(o.servesCuisine ? { servesCuisine: o.servesCuisine } : {}),
  }
}

/** Balise <script type="application/ld+json"> sûre (« < » échappé). */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })

export function buildMetadata(o: {
  locale: Locale
  /** Chemin sans préfixe de langue : '' (accueil), '/map', '/listing/slug'… */
  path: string
  title?: string | null
  description?: string | null
  /** Image prioritaire puis images de repli (première trouvée), ex. [meta.image, cover, réglage par défaut]. */
  images?: unknown[]
  type?: 'website' | 'article'
  publishedTime?: string | null
  /** Pages utilitaires (Mon voyage, hors ligne…) ou contenus de démonstration. */
  noindex?: boolean
  siteName?: string | null
  /** Titre complet, sans le suffixe « — nom du site » du gabarit (accueil). */
  absoluteTitle?: boolean
}): Metadata {
  const title = o.title || undefined
  const description = clip(o.description) || undefined
  const url = absoluteUrl(`/${o.locale}${o.path}`)
  const images = o.images?.map((m) => ogImage(m, title ?? '')).find(Boolean)
  return {
    // Clés absentes plutôt que `undefined` : une valeur `undefined` effacerait le titre / la description par défaut du gabarit.
    ...(title ? { title: o.absoluteTitle ? { absolute: title } : title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url, languages: languageAlternates(o.path) },
    openGraph: {
      type: o.type ?? 'website',
      url,
      title,
      description,
      siteName: o.siteName ?? undefined,
      locale: OG_LOCALE[o.locale],
      alternateLocale: LOCALE_CODES.filter((l) => l !== o.locale).map((l) => OG_LOCALE[l]),
      images,
      ...(o.type === 'article' && o.publishedTime ? { publishedTime: o.publishedTime } : {}),
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images: images?.map((i) => i.url) },
    ...(o.noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
