/** `generateMetadata` des routes publiques : ajoute aux données de la page le nom du site et l'image de partage par défaut (réglages). */
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { buildMetadata } from '@/utilities/seo'

type Input = Omit<Parameters<typeof buildMetadata>[0], 'siteName'>

/** Contenu de démonstration (`isDemo`) : jamais indexé par les moteurs de recherche. */
export const isDemoDoc = (d: unknown) => Boolean(d && typeof d === 'object' && (d as { isDemo?: boolean }).isDemo)

export async function pageMeta(o: Input): Promise<Metadata> {
  const { settings } = await getGlobals(o.locale as Locale)
  // Sans titre propre (accueil) : « nom — signature » ; sans description : signature secondaire (réglages).
  const fallbackTitle = [settings.siteName, settings.tagline].filter(Boolean).join(' — ')
  return buildMetadata({
    ...o,
    title: o.title || fallbackTitle,
    absoluteTitle: o.absoluteTitle ?? !o.title,
    description: o.description || settings.secondaryTagline,
    images: [...(o.images ?? []), settings.seoImage],
    siteName: settings.siteName,
  })
}
