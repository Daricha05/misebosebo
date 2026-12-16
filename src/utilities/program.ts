/**
 * Programme d'un événement (M5), préparé côté serveur pour le composant client ProgramTabs :
 * dates lisibles par langue, artistes et lieux reliés (liens vers leurs pages).
 */
import type { Locale } from '@/i18n/locales'
import type { Artist, Event, Listing } from '@/payload-types'
import type { ProgramDay } from '@/components/client'
import { docPath } from '@/utilities/preview'

// Intl ne connaît pas le malgache : jours et mois écrits ici (vocabulaire structurel, comme les codes de langue).
const MG_DAYS = ['Alahady', 'Alatsinainy', 'Talata', 'Alarobia', 'Alakamisy', 'Zoma', 'Asabotsy']
const MG_MONTHS = ['Janoary', 'Febroary', 'Martsa', 'Aprily', 'Mey', 'Jona', 'Jolay', 'Aogositra', 'Septambra', 'Oktobra', 'Novambra', 'Desambra']

export const dayParts = (iso: string, locale: Locale) => {
  const d = new Date(iso)
  if (locale === 'mg') return { weekday: MG_DAYS[d.getUTCDay()], day: String(d.getUTCDate()), month: `${MG_MONTHS[d.getUTCMonth()].slice(0, 3)}. ${d.getUTCFullYear()}` }
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: 'UTC' }).format(d)
  return { weekday: f({ weekday: 'long' }), day: f({ day: 'numeric' }), month: `${f({ month: 'short' })} ${d.getUTCFullYear()}` }
}

const obj = <T,>(v: unknown): T | null => (v && typeof v === 'object' ? (v as T) : null)

export function programDays(ev: Event | null | undefined, locale: Locale): ProgramDay[] {
  return (ev?.program ?? []).map((d) => ({
    date: d.date,
    ...dayParts(d.date, locale),
    title: d.title,
    sessions: (d.sessions ?? []).map((s) => {
      const place = obj<Listing>(s.place)
      return {
        period: s.period,
        time: s.time,
        title: s.title,
        venue: s.venue || place?.title,
        venueHref: place?.slug ? docPath('listings', place.slug, locale) : null,
        description: s.description,
        artists: (s.artists ?? [])
          .map((a) => obj<Artist>(a))
          .filter((a): a is Artist => Boolean(a?.name))
          .map((a) => ({ name: a.name, href: docPath('artists', a.slug, locale) })),
      }
    }),
  }))
}

/** Artistes d'un événement : ceux de la fiche puis ceux des séances, sans doublon (identifiants). */
export function eventArtistIds(ev: Event | null | undefined): number[] {
  const ids = [
    ...(ev?.artists ?? []),
    ...(ev?.program ?? []).flatMap((d) => (d.sessions ?? []).flatMap((s) => s.artists ?? [])),
  ].map((a) => (typeof a === 'object' ? a.id : a))
  return [...new Set(ids)]
}
