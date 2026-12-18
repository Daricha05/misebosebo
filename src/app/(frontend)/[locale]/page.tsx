import { isLocale } from '@/i18n/locales'
import { getGlobals } from '@/utilities/data'
import { jsonLdHtml, siteJsonLd } from '@/utilities/seo'
import { BlockPage, pageMetadata } from './_page'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return pageMetadata('home', locale)
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  // Données structurées du site (nom, logo, réseaux sociaux : réglages du back-office)
  const ld = isLocale(locale)
    ? await getGlobals(locale).then(({ settings }) =>
        siteJsonLd({
          name: settings.siteName || 'MISEBOSEBO',
          description: settings.secondaryTagline,
          logo: settings.logo,
          sameAs: (settings.social ?? []).map((s) => s.url).filter(Boolean),
          inLanguage: locale,
        }),
      )
    : null
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ld)} />}
      <BlockPage slug="home" locale={locale} />
    </>
  )
}
