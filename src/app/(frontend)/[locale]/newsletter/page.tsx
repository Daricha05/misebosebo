import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { pageMeta } from '@/utilities/metadata'
import { confirmNewsletter } from '../../actions'
import { PageHero } from '../_hero'

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ token?: string; status?: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMeta({ locale, path: '/newsletter', title: (await getGlobals(locale)).uiMap.newsletterTitle, noindex: true })
}

/**
 * Seconde étape du double opt-in. Le lien de l'e-mail ouvre cette page ; l'inscription n'est confirmée qu'au clic
 * sur le bouton (les antivirus de messagerie ouvrent les liens mais n'envoient pas de formulaire).
 */
export default async function NewsletterPage({ params, searchParams }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const { token, status } = await searchParams
  const { uiMap: ui } = await getGlobals(locale)

  let body: React.ReactNode
  if (status === 'ok') body = <p className="lead">{ui.newsletterConfirmed}</p>
  else if (token && !status) {
    body = (
      <form action={confirmNewsletter}>
        <p className="lead">{ui.newsletterConfirmText}</p>
        <input type="hidden" name="token" value={token} />
        <input type="hidden" name="locale" value={locale} />
        <button className="btn" type="submit">
          {ui.newsletterEmailButton}
        </button>
      </form>
    )
  } else body = <p className="lead">{ui.newsletterInvalid}</p>

  return (
    <>
      <PageHero title={ui.newsletterTitle} locale={locale} />
      <section className="band" style={{ paddingTop: 40 }}>
        <div className="in offpage">{body}</div>
      </section>
    </>
  )
}
