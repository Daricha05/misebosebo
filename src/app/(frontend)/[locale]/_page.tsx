import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { getGlobals, getReadContext } from '@/utilities/data'
import { isDemoDoc, pageMeta } from '@/utilities/metadata'

/** Rendu commun d'une page construite par blocs (accueil, culture, festival, guide…). */
export async function BlockPage({ slug, locale: raw }: { slug: string; locale: string }) {
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap }, { user, draft }] = await Promise.all([getGlobals(locale), getReadContext()])
  const page = await ContentSM.page(slug, { locale, draft, user })
  if (!page) notFound()
  const target = { collection: 'pages' as const, id: page.id }
  return (
    <>
      <EditTargetMarker {...target} label={page.title} />
      <RenderBlocks
        blocks={page.layout}
        adminHref={`/admin/collections/pages/${page.id}?locale=${locale}`}
        c={{ locale, ui: uiMap, target, user, draft }}
      />
    </>
  )
}

export async function pageMetadata(slug: string, raw: string) {
  if (!isLocale(raw)) return {}
  const page = await ContentSM.page(slug, { locale: raw })
  if (!page) return {}
  const layout = (page.layout ?? []) as unknown as Record<string, unknown>[]
  const first = (k: string) => layout.map((b) => b[k]).find((v) => v && (typeof v !== 'string' || v.trim()))
  return pageMeta({
    locale: raw,
    path: slug === 'home' ? '' : `/${slug}`,
    // Accueil : le gabarit du site (« nom — signature ») plutôt que « Accueil — nom »
    title: page.meta?.title || (slug === 'home' ? undefined : page.title),
    // Titre SEO saisi : affiché tel quel, sans le suffixe « — nom du site »
    absoluteTitle: Boolean(page.meta?.title),
    description: page.meta?.description || (first('text') as string | undefined) || (first('intro') as string | undefined),
    images: [page.meta?.image, first('image')],
    noindex: isDemoDoc(page),
  })
}
