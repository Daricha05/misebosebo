import { BlockPage, pageMetadata } from '../_page'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  return pageMetadata(slug, locale)
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params
  return <BlockPage slug={slug} locale={locale} />
}
