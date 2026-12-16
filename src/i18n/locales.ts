export const LOCALES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'mg', label: 'Malagasy' },
] as const

export type Locale = (typeof LOCALES)[number]['code']
export const LOCALE_CODES = LOCALES.map((l) => l.code) as Locale[]
export const DEFAULT_LOCALE: Locale = 'fr'

export const isLocale = (v: string | undefined | null): v is Locale => !!v && (LOCALE_CODES as string[]).includes(v)

/** Choisit la langue du visiteur à partir de l'en-tête Accept-Language. */
export const pickLocale = (acceptLanguage: string | null): Locale => {
  const prefs = (acceptLanguage || '').toLowerCase().split(',').map((p) => p.trim().slice(0, 2))
  return (prefs.find((p) => isLocale(p)) as Locale) || 'en'
}
