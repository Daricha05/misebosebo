import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext, getTaxonomies } from '@/utilities/data'
import { MapView } from '@/components/map'
import { mapLabels, mapPoints } from '@/utilities/map'
import { PageHero } from '../_hero'
import { pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { uiMap } = await getGlobals(locale)
  return pageMeta({ locale, path: '/map', title: uiMap.mapLink, description: uiMap.mapNote })
}

/** Carte interactive Mapbox : seules les fiches avec coordonnées vérifiées apparaissent. */
export default async function MapPage({ params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap }, { user, draft }, tax] = await Promise.all([getGlobals(locale), getReadContext(), getTaxonomies(locale)])
  const items = await ContentSM.listings({ locale, user, draft, withGeo: true, limit: 500 })
  return (
    <>
      <PageHero title={uiMap.mapLink} locale={locale} />
      <section className="band" style={{ paddingTop: 40 }}>
        <div className="in">
          <MapView list points={mapPoints(items, locale)} token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN} typeLabels={tax.typeLabel} labels={mapLabels(uiMap)} note={uiMap.mapNote} />
        </div>
      </section>
    </>
  )
}
