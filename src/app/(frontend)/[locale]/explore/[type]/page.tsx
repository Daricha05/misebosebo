import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext, getTaxonomies } from '@/utilities/data'
import { EXPLORE } from '@/i18n/listingTypes'
import { ListingCard } from '@/components/ListingCard'
import { Icon } from '@/components/ui'
import type { Listing } from '@/payload-types'
import { PageHero } from '../../_hero'
import { pageMeta } from '@/utilities/metadata'

type Props = { params: Promise<{ locale: string; type: string }>; searchParams: Promise<{ sub?: string; q?: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, type } = await params
  if (!isLocale(locale) || !EXPLORE[type]) return {}
  return pageMeta({ locale, path: `/explore/${type}`, title: (await getTaxonomies(locale)).typeLabel[EXPLORE[type]] })
}

/** Annuaire filtrable (rendu serveur : fonctionne sans JavaScript, idéal sur mobile et réseau lent). */
export default async function Explore({ params, searchParams }: Props) {
  const { locale: raw, type: seg } = await params
  const type = EXPLORE[seg] as Listing['type'] | undefined
  if (!isLocale(raw) || !type) notFound()
  const locale = raw as Locale
  const { sub, q } = await searchParams
  const [{ uiMap }, { user, draft }, tax] = await Promise.all([getGlobals(locale), getReadContext(), getTaxonomies(locale)])
  const subs = tax.subs[type]
  const current = sub ? subs.find((s) => s.key === sub) : undefined
  const validSub = current?.key
  const items = await ContentSM.listings({ locale, user, draft, type, subId: current?.id, q: q?.slice(0, 80) })
  const all = await ContentSM.listings({ locale, user, draft, type, limit: 1 })
  const cover = items[0]?.cover ?? all[0]?.cover
  const base = `/${locale}/explore/${seg}`
  const qs = (s?: string) => {
    const u = new URLSearchParams()
    if (s) u.set('sub', s)
    if (q) u.set('q', q)
    const str = u.toString()
    return str ? `${base}?${str}` : base
  }
  return (
    <>
      <PageHero image={cover} title={tax.typeLabel[type]} locale={locale} />
      <section className="band" style={{ paddingTop: 40 }}>
        <div className="in">
          <form className="tbar" action={base}>
            <label className="sbox">
              <Icon n="search" s={18} />
              <input type="search" name="q" defaultValue={q} placeholder={uiMap.search} aria-label={uiMap.search} />
              {validSub && <input type="hidden" name="sub" value={validSub} />}
            </label>
            <Link className="btn soft" href={`/${locale}/map`}>
              <Icon n="map" s={17} /> {uiMap.mapLink}
            </Link>
          </form>
          <div className="chips">
            <Link className={`chip${!validSub ? ' on' : ''}`} href={qs()}>{uiMap.all}</Link>
            {subs.map((s) => (
              <Link key={s.id} className={`chip${validSub === s.key ? ' on' : ''}`} href={qs(s.key)} style={{ textDecoration: 'none' }}>
                {s.label}
              </Link>
            ))}
          </div>
          <p className="rc">{uiMap.results.replace('{n}', String(items.length))}</p>
          {items.length ? (
            <div className="cards">{items.map((d) => <ListingCard key={d.id} d={d} locale={locale} ui={uiMap} />)}</div>
          ) : (
            <div className="empty">{uiMap.noResults}</div>
          )}
        </div>
      </section>
    </>
  )
}
