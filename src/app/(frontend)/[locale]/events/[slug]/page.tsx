import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getReadContext } from '@/utilities/data'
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
    description: ev.meta?.description || ev.excerpt || [ev.dateLabel, ev.venue].filter(Boolean).join(' · '),
    images: [ev.meta?.image, ev.cover],
    noindex: isDemoDoc(ev),
  })
}

export default async function EventPage({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const { user, draft } = await getReadContext()
  const ev = await ContentSM.event(slug, { locale, user, draft })
  if (!ev) notFound()
  const target = { collection: 'events' as const, id: ev.id }
  return (
    <>
      <EditTargetMarker {...target} label={ev.title} />
      <PageHero image={ev.cover} title={ev.title} text={[ev.dateLabel, ev.venue].filter(Boolean).join(' · ')} locale={locale} />
      <section className="band">
        <div className="in" style={{ maxWidth: 820 }}>
          <E as="p" className="lead" value={ev.excerpt} path="excerpt" target={target} multiline style={{ fontSize: 21 }} />
          <RichText data={ev.description} />
        </div>
      </section>
    </>
  )
}
