import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext } from '@/utilities/data'
import { ProgramTabs } from '@/components/client'
import { ArtistGrid } from '@/blocks/RenderBlocks'
import { eventArtistIds, programDays } from '@/utilities/program'
import { docPath } from '@/utilities/preview'
import { eventJsonLd, jsonLdHtml } from '@/utilities/seo'
import { RichText } from '@/components/ui'
import { Editable as E } from '@/components/edit/Editable'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { PageHero } from '../../_hero'
import { isDemoDoc, pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const ev = await ContentSM.event(slug, { locale })
  if (!ev) return {}
  return pageMeta({
    locale,
    path: `/events/${slug}`,
    title: ev.meta?.title || ev.title,
    // Titre SEO saisi : affiché tel quel, sans le suffixe « — nom du site »
    absoluteTitle: Boolean(ev.meta?.title),
    description: ev.meta?.description || ev.excerpt || [ev.dateLabel, ev.venue].filter(Boolean).join(' · '),
    images: [ev.meta?.image, ev.cover],
    noindex: isDemoDoc(ev),
  })
}

export default async function EventPage({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap: ui, settings }, { user, draft }] = await Promise.all([getGlobals(locale), getReadContext()])
  const ev = await ContentSM.event(slug, { locale, user, draft })
  if (!ev) notFound()
  const target = { collection: 'events' as const, id: ev.id }
  const days = programDays(ev, locale)
  const artists = await ContentSM.artistsByIds(eventArtistIds(ev), { locale, user, draft })
  const ld = eventJsonLd({
    name: ev.title,
    url: docPath('events', ev.slug, locale),
    startDate: ev.startDate,
    endDate: ev.endDate,
    description: ev.excerpt,
    image: ev.cover,
    venue: ev.venue,
    performers: artists.filter((a) => !a.isDemo).map((a) => ({ name: a.name, url: docPath('artists', a.slug, locale) })),
    organizer: settings.siteName,
    inLanguage: locale,
  })
  return (
    <>
      <EditTargetMarker {...target} label={ev.title} />
      {!ev.isDemo && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ld)} />}
      <PageHero image={ev.cover} title={ev.title} text={[ev.dateLabel, ev.venue].filter(Boolean).join(' · ')} locale={locale} />
      <section className="band">
        <div className="in" style={{ maxWidth: 820 }}>
          <E as="p" className="lead" value={ev.excerpt} path="excerpt" target={target} multiline style={{ fontSize: 21 }} />
          <RichText data={ev.description} />
        </div>
      </section>
      {days.length > 0 && (
        <section className="band t-sand" id="programme">
          <div className="in">
            <div className="head">
              <div>
                <h2>{ui.eventProgram}</h2>
              </div>
            </div>
            <ProgramTabs days={days} emptyText="" withLabel={ui.programWith} />
          </div>
        </section>
      )}
      {artists.length > 0 && (
        <section className="band" id="artistes">
          <div className="in">
            <ArtistGrid artists={artists} c={{ locale, ui }} />
          </div>
        </section>
      )}
    </>
  )
}
