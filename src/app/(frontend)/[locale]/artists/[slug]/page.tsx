import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext } from '@/utilities/data'
import { Editable as E } from '@/components/edit/Editable'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { isDemoDoc, pageMeta } from '@/utilities/metadata'
import { dayParts } from '@/utilities/program'
import { docPath } from '@/utilities/preview'
import { PageHero } from '../../_hero'

type Props = { params: Promise<{ locale: string; slug: string }> }

// Noms de marques (non traduits) ; un site web est affiché par son nom de domaine.
const BRAND: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', spotify: 'Spotify', soundcloud: 'SoundCloud' }
const linkLabel = (network: string, url: string) => {
  if (BRAND[network]) return BRAND[network]
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const a = await ContentSM.artist(slug, { locale })
  if (!a) return {}
  return pageMeta({
    locale,
    path: `/artists/${slug}`,
    title: a.meta?.title || a.name,
    // Titre SEO saisi : affiché tel quel, sans le suffixe « — nom du site »
    absoluteTitle: Boolean(a.meta?.title),
    description: a.meta?.description || a.bio || [a.discipline, a.origin].filter(Boolean).join(' · '),
    images: [a.meta?.image, a.photo],
    noindex: isDemoDoc(a),
  })
}

/** Fiche artiste : présentation, liens, et séances du programme où l'artiste se produit (relations saisies dans l'admin). */
export default async function ArtistPage({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap: ui }, { user, draft }] = await Promise.all([getGlobals(locale), getReadContext()])
  const a = await ContentSM.artist(slug, { locale, user, draft })
  if (!a) notFound()
  const target = { collection: 'artists' as const, id: a.id }

  // Séances où l'artiste apparaît, dans l'ordre du programme
  const events = await ContentSM.eventsWithArtist(a.id, { locale, user, draft })
  const has = (list: unknown[] | null | undefined) => (list ?? []).some((x) => (typeof x === 'object' ? (x as { id: number }).id : x) === a.id)
  const onStage = events.flatMap((ev) => {
    const sessions = (ev.program ?? []).flatMap((d) =>
      (d.sessions ?? []).filter((s) => has(s.artists)).map((s) => ({ key: `${ev.id}-${d.id}-${s.id}`, date: d.date, ...s })),
    )
    return [{ ev, sessions }]
  })

  return (
    <>
      <EditTargetMarker {...target} label={a.name} />
      <PageHero image={a.photo} title={a.name} text={[a.discipline, a.origin].filter(Boolean).join(' · ')} locale={locale} />
      <section className="band">
        <div className="in" style={{ maxWidth: 820 }}>
          {a.isDemo && <p className="note">{ui.demoBadge}</p>}
          <E as="p" className="lead" value={a.bio} path="bio" target={target} multiline style={{ fontSize: 20 }} />
          {!!a.links?.length && (
            <>
              <h3 className="sub">{ui.artistLinks}</h3>
              <ul className="alinks">
                {a.links.map((l) => (
                  <li key={l.id ?? l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer">
                      {linkLabel(l.network, l.url)}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {onStage.length > 0 && (
            <>
              <h3 className="sub">{ui.artistOnStage}</h3>
              <ul className="astage">
                {onStage.map(({ ev, sessions }) => (
                  <li key={ev.id}>
                    <Link href={docPath('events', ev.slug, locale)}>
                      <b>{ev.title}</b>
                    </Link>
                    {sessions.length > 0 ? (
                      <ul>
                        {sessions.map((s) => {
                          const d = dayParts(s.date, locale)
                          return (
                            <li key={s.key}>
                              <span className="when">
                                {d.weekday} {d.day} {d.month}
                                {s.time ? ` · ${s.time}` : ''}
                              </span>
                              {[s.title, s.venue].filter(Boolean).join(' — ')}
                            </li>
                          )
                        })}
                      </ul>
                    ) : (
                      ev.dateLabel && <span className="when">{ev.dateLabel}</span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  )
}
