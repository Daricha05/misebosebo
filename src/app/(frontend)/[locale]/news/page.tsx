import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext } from '@/utilities/data'
import { NewsGrid } from '@/blocks/RenderBlocks'
import { PageHero } from '../_hero'
import { pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMeta({ locale, path: '/news', title: (await getGlobals(locale)).uiMap.news })
}

export default async function NewsIndex({ params, searchParams }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const page = Math.max(1, Number((await searchParams).page) || 1)
  const [{ uiMap }, { user, draft }] = await Promise.all([getGlobals(locale), getReadContext()])
  const res = await ContentSM.posts({ locale, user, draft, limit: 12, page })
  return (
    <>
      <PageHero title={uiMap.news} locale={locale} />
      <section className="band">
        <div className="in">
          <NewsGrid posts={res.docs} c={{ locale, ui: uiMap }} />
          {res.totalPages > 1 && (
            <div className="ctas" style={{ marginTop: 36 }}>
              {res.hasPrevPage && <Link className="btn soft" href={`?page=${page - 1}`}>←</Link>}
              <span className="note">{page} / {res.totalPages}</span>
              {res.hasNextPage && <Link className="btn soft" href={`?page=${page + 1}`}>→</Link>}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
