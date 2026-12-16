import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext, getTaxonomies } from '@/utilities/data'
import { MapView } from '@/components/client'
import { docPath } from '@/utilities/preview'
import { PageHero } from '../_hero'

type Props = { params: Promise<{ locale: string }> }

/** Carte interactive Mapbox : seules les fiches avec coordonnées vérifiées apparaissent. */
export default async function MapPage({ params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap }, { user, draft }, tax] = await Promise.all([getGlobals(locale), getReadContext(), getTaxonomies(locale)])
  const items = await ContentSM.listings({ locale, user, draft, withGeo: true, limit: 500 })
  const points = items
    .filter((d) => d.geo?.lat != null && d.geo?.lng != null)
    .map((d) => ({ id: d.id, lat: d.geo!.lat!, lng: d.geo!.lng!, title: d.title, type: d.type, excerpt: d.excerpt, href: docPath('listings', d.slug, locale) }))
  const labels = tax.typeLabel
  return (
    <>
      <PageHero title={uiMap.mapLink} locale={locale} />
      <section className="band" style={{ paddingTop: 40 }}>
        <div className="in">
          <MapView points={points} token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN} typeLabels={labels} note={uiMap.mapNote} />
        </div>
      </section>
    </>
  )
}
