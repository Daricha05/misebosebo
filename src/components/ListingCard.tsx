import React from 'react'
import Link from 'next/link'
import type { Listing } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { SUB_LABEL, AMENITY, subOf } from '@/i18n/dict'
import { Icon, Media } from './ui'
import { docPath } from '@/utilities/preview'
import { FavButton } from './trip'

const TYPE_ICON: Record<string, string> = { place: 'mountain', restaurant: 'utensils', stay: 'bed', activity: 'compass', artisan: 'scissors' }

export function ListingCard({ d, locale, ui }: { d: Listing; locale: Locale; ui: Record<string, string> }) {
  const href = docPath('listings', d.slug, locale)
  const sub = subOf(d as never)
  const meta: string[] = []
  if (d.type === 'restaurant') {
    if (d.restaurant?.priceRange) meta.push('€'.repeat(Number(d.restaurant.priceRange)))
    if (d.restaurant?.hours) meta.push(d.restaurant.hours)
  }
  if (d.type === 'stay') (d.stay?.amenities ?? []).slice(0, 3).forEach((a) => AMENITY[a] && meta.push(AMENITY[a][1][locale]))
  if (d.type === 'activity' && d.activity?.duration) meta.push(d.activity.duration)
  return (
    <article className="card">
      <Link className="ph2" href={href} aria-label={`${ui.viewDetails}: ${d.title}`}>
        <Media m={d.cover} />
        {d.isDemo && <span className="demo">{ui.demoBadge}</span>}
        {sub && (
          <span className="sub">
            <Icon n={TYPE_ICON[d.type]} s={15} />
            {SUB_LABEL[d.type]?.[sub]?.[locale]}
          </span>
        )}
      </Link>
      <FavButton id={d.id} title={d.title} ui={{ tripAdd: ui.tripAdd, tripAdded: ui.tripAdded, tripRemoved: ui.tripRemoved }} />
      <div className="bd">
        <h3>
          <Link href={href}>{d.title}</Link>
        </h3>
        {d.town && (
          <span className="where">
            <Icon n="pin" s={15} />
            {d.town}
          </span>
        )}
        <p className="ds">{d.excerpt}</p>
        {meta.length > 0 && (
          <div className="meta">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
        <div className="cf">
          <Link className="more" href={href}>
            {ui.viewDetails} <Icon n="arrow" s={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}
