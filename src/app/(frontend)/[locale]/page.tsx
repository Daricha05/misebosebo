import { BlockPage, pageMetadata } from './_page'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return pageMetadata('home', locale)
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  return <BlockPage slug="home" locale={locale} />
}
