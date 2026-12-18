import React from 'react'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import '../styles.css'
import { isLocale, LOCALE_CODES, type Locale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { currentUser } from '../actions'
import { EditProvider } from '@/components/edit/EditProvider'
import { AdminBar } from '@/components/edit/AdminBar'
import { LivePreviewListener, MobileNav, SiteHeader } from '@/components/client'
import { SiteFooter } from '@/components/SiteFooter'
import { BackToTop } from '@/components/backtotop'
import { hrefOf, logoSrc } from '@/components/ui'
import { Toaster } from '@/components/trip'
import { OfflineSupport } from '@/components/offline'
import { buildMetadata, siteUrl } from '@/utilities/seo'
import type { SearchLabels } from '@/components/search'

/** Seuls les libellés utiles à l'en-tête sont envoyés au client. */
const HEADER_KEYS = ['search', 'searchTitle', 'searchHint', 'searchPopular', 'searchNone', 'searchKeys', 'searchPages', 'searchListings', 'searchEvents', 'searchNews', 'demoBadge', 'close', 'trip'] as const
const headerLabels = (ui: Record<string, string>) => Object.fromEntries(HEADER_KEYS.map((k) => [k, ui[k] ?? ''])) as SearchLabels & { trip: string }

export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { settings } = await getGlobals(locale)
  // Valeurs par défaut (accueil et pages sans métadonnées propres) ; chaque route complète avec pageMeta().
  // Pas de canonical / hreflang ici : ils seraient hérités par les routes qui n'en déclarent pas.
  const { alternates: _alternates, ...base } = buildMetadata({ locale, path: '', description: settings.secondaryTagline, images: [settings.seoImage], siteName: settings.siteName })
  return {
    ...base,
    metadataBase: new URL(siteUrl()),
    title: { default: `${settings.siteName} — ${settings.tagline}`, template: `%s — ${settings.siteName}` },
    // Codes de vérification Google Search Console / Bing Webmaster Tools (variables d'environnement)
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
    },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ settings, header, footer, uiMap: ui }, user, draft] = await Promise.all([getGlobals(locale), currentUser(), draftMode()])

  const nav = (header.nav ?? [])
    .map((n, i) => ({
      href: hrefOf(n.link, locale) || '#',
      label: n.link?.label || '',
      path: `nav.${i}.link.label`,
      icon: n.icon || null,
      children: (n.children ?? [])
        .map((x, j) => ({ href: hrefOf(x.link, locale) || '#', label: x.link?.label || '', path: `nav.${i}.children.${j}.link.label`, icon: x.icon || null }))
        .filter((x) => x.label),
    }))
    .filter((n) => n.label)
  const mobile = (header.mobileNav ?? [])
    .map((n) => ({ href: hrefOf(n.link, locale) || '#', label: n.link?.label || '', icon: n.icon || 'arrow' }))
    .filter((n) => n.label)

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap"
        />
      </head>
      <body>
        <EditProvider canEdit={Boolean(user)} locale={locale}>
          <SiteHeader
            locale={locale}
            siteName={settings.siteName || 'MISEBOSEBO'}
            tagline={settings.tagline || ''}
            logo={logoSrc(settings.logo)}
            nav={nav}
            banner={settings.bannerEnabled ? settings.bannerText : null}
            ui={headerLabels(ui)}
          />
          <main>{children}</main>
          <SiteFooter locale={locale} settings={settings} footer={footer} ui={ui} />
          <MobileNav items={mobile} />
          <BackToTop label={ui.backToTop ?? ''} />
          <Toaster />
          <OfflineSupport visitor={!user && !draft.isEnabled} locale={locale} labels={{ offline: ui.offline ?? '', offlineLink: ui.offlineLink ?? '' }} />
          {user && <AdminBar name={user.name} role={user.role} />}
          {draft.isEnabled && <LivePreviewListener serverURL={process.env.NEXT_PUBLIC_SERVER_URL || ''} />}
        </EditProvider>
      </body>
    </html>
  )
}
