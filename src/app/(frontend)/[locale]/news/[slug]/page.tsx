import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext } from '@/utilities/data'
import { formatDate, RichText } from '@/components/ui'
import { Editable as E } from '@/components/edit/Editable'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { PageHero } from '../../_hero'
import { isDemoDoc, pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const p = await ContentSM.post(slug, { locale })
  if (!p) return {}
  return pageMeta({
    locale,
    path: `/news/${slug}`,
    title: p.meta?.title || p.title,
    // Titre SEO saisi : affiché tel quel, sans le suffixe « — nom du site »
    absoluteTitle: Boolean(p.meta?.title),
    description: p.meta?.description || p.excerpt,
    images: [p.meta?.image, p.cover],
    type: 'article',
    publishedTime: p.publishedAt,
    noindex: isDemoDoc(p),
  })
}

export default async function NewsPost({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap }, { user, draft }] = await Promise.all([getGlobals(locale), getReadContext()])
  const post = await ContentSM.post(slug, { locale, user, draft })
  if (!post) notFound()
  const target = { collection: 'posts' as const, id: post.id }
  const cat = typeof post.category === 'object' ? post.category?.title : null
  return (
    <>
      <EditTargetMarker {...target} label={post.title} />
      <PageHero image={post.cover} title={post.title} locale={locale} crumb={{ href: `/${locale}/news`, label: uiMap.news }} />
      <article className="band">
        <div className="in" style={{ maxWidth: 820 }}>
          <p className="kick">
            {formatDate(post.publishedAt, locale)}
            {cat ? ` · ${cat}` : ''}
            {post.isDemo ? ` · ${uiMap.demoBadge}` : ''}
          </p>
          <E as="p" className="lead" value={post.excerpt} path="excerpt" target={target} multiline style={{ fontSize: 21, lineHeight: 1.5 }} />
          <RichText data={post.content} />
        </div>
      </article>
    </>
  )
}
