import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { getGlobals, getReadContext, getTaxonomies } from '@/utilities/data'
import { EXPLORE_SEGMENT } from '@/i18n/listingTypes'
import { label, taxo } from '@/utilities/taxonomy'
import { Icon, RichText } from '@/components/ui'
import { LightboxGallery } from '@/components/gallery'
import { FavButton } from '@/components/trip'
import { Editable as E } from '@/components/edit/Editable'
import { EditTargetMarker } from '@/components/edit/EditProvider'
import { RequestForm } from '@/components/client'
import { PhoneST, directionsUrl } from '@/services/tech/PhoneST'
import { PageHero } from '../../_hero'
import { isDemoDoc, pageMeta } from '@/utilities/metadata'
import { jsonLdHtml, listingJsonLd } from '@/utilities/seo'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const l = await ContentSM.listing(slug, { locale })
  if (!l) return {}
  return pageMeta({
    locale,
    path: `/listing/${slug}`,
    title: l.meta?.title || l.title,
    // Titre SEO saisi : affiché tel quel, sans le suffixe « — nom du site »
    absoluteTitle: Boolean(l.meta?.title),
    description: l.meta?.description || l.excerpt,
    images: [l.meta?.image, l.cover],
    noindex: isDemoDoc(l),
  })
}

/** Fiche détaillée : restaurant, hébergement, activité, lieu ou artisan (champs conditionnels). */
export default async function ListingPage({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const [{ uiMap: ui }, { user, draft }, tax] = await Promise.all([getGlobals(locale), getReadContext(), getTaxonomies(locale)])
  const d = await ContentSM.listing(slug, { locale, user, draft })
  if (!d) notFound()
  const target = { collection: 'listings' as const, id: d.id }
  const sub = label(d.sub)
  const typeLabel = tax.typeLabel[d.type]
  const tel = PhoneST.tel(d.phone)
  const wa = PhoneST.whatsapp(d.whatsapp || d.phone, d.title)
  const dir = directionsUrl(d.geo?.lat, d.geo?.lng)
  const rows: [string, string, React.ReactNode][] = []
  if (d.address) rows.push(['pin', ui.address, d.address])
  if (d.type === 'restaurant') {
    if (d.restaurant?.hours) rows.push(['clock', ui.hours, d.restaurant.hours])
    if (d.restaurant?.priceRange) rows.push(['cash', ui.price, '€'.repeat(Number(d.restaurant.priceRange))])
  }
  if (d.type === 'stay') rows.push(['cash', ui.rates, d.stay?.rateFrom ? `${d.stay.rateFrom.toLocaleString(locale)} ${d.stay.currency}` : ui.onRequest])
  if (d.type === 'activity') {
    if (d.activity?.duration) rows.push(['clock', ui.duration, d.activity.duration])
    if (d.activity?.provider) rows.push(['users', ui.provider, d.activity.provider])
  }
  if (d.phone) rows.push(['phone', ui.call, PhoneST.display(d.phone)])
  if (d.email) rows.push(['mail', 'E-mail', d.email])

  // Données structurées : fiches réelles et publiées uniquement (jamais le contenu de démonstration)
  const ld = d.isDemo || d._status !== 'published'
    ? null
    : listingJsonLd({
        type: d.type, name: d.title, url: `/${locale}/listing/${d.slug}`, description: d.excerpt, image: d.cover,
        address: d.address, town: d.town, telephone: PhoneST.normalize(d.phone), email: d.email, geo: d.geo,
        servesCuisine: d.type === 'restaurant' ? d.restaurant?.specialties : null, inLanguage: locale,
      })

  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ld)} />}
      <EditTargetMarker {...target} label={d.title} />
      <PageHero image={d.cover} title={d.title} locale={locale} crumb={{ href: `/${locale}/explore/${EXPLORE_SEGMENT[d.type]}`, label: typeLabel }} />
      <section className="band" style={{ paddingTop: 48 }}>
        <div className="in detail">
          <div>
            <p className="kick">
              {typeLabel}
              {sub ? ` · ${sub}` : ''}
              {d.isDemo ? ` · ${ui.demoBadge}` : ''}
            </p>
            <E as="p" className="lead" value={d.excerpt} path="excerpt" target={target} multiline style={{ fontSize: 21, lineHeight: 1.5 }} />
            <RichText data={d.description} />
            {!!d.gallery?.length && <LightboxGallery images={d.gallery} ui={{ close: ui.close, prev: ui.prev, next: ui.next }} />}
            {d.type === 'stay' && !!d.stay?.amenities?.length && (
              <>
                <h3 style={{ margin: '28px 0 12px' }}>{ui.amenities}</h3>
                <div className="tags">
                  {d.stay.amenities.map(taxo).map((a) =>
                    a ? (
                      <span key={a.id}>
                        <Icon n={a.icon} s={14} />
                        {a.label}
                      </span>
                    ) : null,
                  )}
                </div>
              </>
            )}
          </div>
          <aside>
            {rows.length > 0 && (
              <dl className="fields" style={{ borderTop: 0, paddingTop: 0 }}>
                {rows.map(([ic, k, v]) => (
                  <React.Fragment key={k}>
                    <dt><Icon n={ic} s={15} />{k}</dt>
                    <dd>{v}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
            <div className="acts">
              <FavButton id={d.id} variant="button" ui={{ tripAdd: ui.tripAdd, tripAdded: ui.tripAdded, tripRemoved: ui.tripRemoved }} />
              {dir && <a className="btn green" href={dir} target="_blank" rel="noreferrer"><Icon n="nav" s={17} />{ui.directions}</a>}
              {wa && <a className="btn wa" href={wa} target="_blank" rel="noreferrer"><Icon n="chat" s={17} />{ui.whatsapp}</a>}
              {tel && <a className="btn soft" href={tel}><Icon n="phone" s={17} />{ui.call}</a>}
              {d.stay?.bookingUrl && <a className="btn" href={d.stay.bookingUrl} target="_blank" rel="noreferrer">{ui.book}</a>}
            </div>
            {d.type !== 'place' && (
              <>
                <h3 style={{ fontSize: 22 }}>{d.type === 'stay' ? ui.book : ui.contactTitle}</h3>
                <RequestForm kind={d.type === 'stay' ? 'booking' : 'contact'} listingId={d.id} locale={locale} labels={ui} />
              </>
            )}
            <Link className="more" href={`/${locale}/map`}><Icon n="map" s={16} /> {ui.mapLink}</Link>
          </aside>
        </div>
      </section>
    </>
  )
}
