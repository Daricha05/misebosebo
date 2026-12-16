import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { OfflineList } from '@/components/offline'
import { PageHero } from '../_hero'
import { pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { uiMap } = await getGlobals(locale)
  return pageMeta({ locale, path: '/offline', title: uiMap.offlineTitle, noindex: true })
}

/**
 * Page de secours hors ligne : mise en cache par le service worker à son installation (public/sw.js),
 * servie quand une page demandée sans réseau n'a jamais été consultée. Liste les fiches gardées sur l'appareil.
 */
export default async function OfflinePage({ params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const { uiMap } = await getGlobals(locale)
  return (
    <>
      <PageHero title={uiMap.offlineTitle} locale={locale} />
      <section className="band" style={{ paddingTop: 40 }}>
        <div className="in offpage">
          <p className="lead">{uiMap.offlineText}</p>
          <OfflineList locale={locale} emptyText={uiMap.offlineNone} />
        </div>
      </section>
    </>
  )
}
