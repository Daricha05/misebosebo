import React from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { getGlobals, getReadContext } from '@/utilities/data'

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
  return {
    title: page.meta?.title || page.title,
    description: page.meta?.description || undefined,
  }
}
