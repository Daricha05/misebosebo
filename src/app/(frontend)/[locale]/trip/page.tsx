import React, { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { TripView } from '@/components/trip'
import { PageHero } from '../_hero'
import { pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { uiMap } = await getGlobals(locale)
  return pageMeta({ locale, path: '/trip', title: uiMap.trip, noindex: true })
}

/** « Mon voyage » : la liste vit dans le navigateur ; `?ids=1,2,3` affiche un voyage partagé. */
export default async function TripPage({ params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const { uiMap } = await getGlobals(locale)
  return (
    <>
      <PageHero title={uiMap.trip} locale={locale} />
      <Suspense>
        <TripView locale={locale} ui={uiMap} />
      </Suspense>
    </>
  )
}
