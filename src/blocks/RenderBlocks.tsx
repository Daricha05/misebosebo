import React from 'react'
import Link from 'next/link'
import type { Artist, Event, Listing, Media as MediaDoc, Page, Partner, Post } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { LISTING_TYPE_VALUES } from '@/i18n/listingTypes'
import { getTaxonomies } from '@/utilities/data'
import { Btn, formatDate, hrefOf, Icon, isMedia, Media, RichText } from '@/components/ui'
import { Editable as E, BlockFrame } from '@/components/edit/Editable'
import { ListingCard } from '@/components/ListingCard'
import { Checklist, ProgramTabs, RequestForm, type ProgramDay } from '@/components/client'
import { MapView } from '@/components/map'
import { NewsletterForm } from '@/components/newsletter'
import { eventArtistIds, programDays } from '@/utilities/program'
import { parseVideoUrl } from '@/utilities/video'
import { VideoPlayer } from '@/components/video'
import { Countdown } from '@/components/countdown'
import { mapLabels, mapPoints } from '@/utilities/map'
import { LightboxGallery, Rail } from '@/components/gallery'
import { SubmissionForm } from '@/components/submission'
import { docPath } from '@/utilities/preview'
import type { EditTarget } from '@/services/content/ContentSM'
import type { User } from '@/payload-types'

type Block = NonNullable<Page['layout']>[number]
type B<T extends Block['blockType']> = Extract<Block, { blockType: T }>
export type Ctx = { locale: Locale; ui: Record<string, string>; target: EditTarget; user: User | null; draft: boolean }
type P<T extends Block['blockType']> = { b: B<T>; p: string; c: Ctx }

const BLOCK_LABEL: Record<string, string> = {
  hero: 'Hero', textImage: 'Texte + image', categoryGrid: 'Catégories', listings: 'Fiches', duo: 'Bandeau double', iconCards: 'Cartes',
  featuredEvent: 'Événement', program: 'Programme', news: 'Actualités', gallery: 'Galerie', editorialRows: 'Rangées',
  guide: 'Guide', partners: 'Partenaires', map: 'Carte', cta: 'Appel à l’action', contactForm: 'Formulaire', submissionForm: 'Proposer un établissement', video: 'Vidéo', artists: 'Artistes', newsletter: 'Newsletter', richContent: 'Texte',
}

const th = (t?: string | null) => (t && t !== 'light' ? ` t-${t}` : '')

/** Décor de section (« Image de fond ») : passé en variable CSS --bg, dessiné par .scenic::before. */
const decor = (m: Parameters<typeof isMedia>[0]): React.CSSProperties | undefined =>
  isMedia(m) && m.url ? ({ '--bg': `url("${m.sizes?.hero?.url || m.url}")` } as React.CSSProperties) : undefined

function Head({ b, p, c }: { b: { kicker?: string | null; title?: string | null; intro?: string | null }; p: string; c: Ctx }) {
  if (!b.kicker && !b.title && !b.intro) return null
  return (
    <div className="head">
      <div>
        <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
        <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
      </div>
      <div>
        <E as="p" value={b.intro} path={`${p}.intro`} target={c.target} multiline />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ hero */
function Hero({ b, p, c }: P<'hero'>) {
  if (b.size === 'page') {
    return (
      <section className="ph">
        <Media m={b.image} size="hero" className="scene" priority />
        <div className="ct">
          <E as="p" className="crumb" value={b.kicker} path={`${p}.kicker`} target={c.target} />
          <h1 className="rise"><E value={b.title} path={`${p}.title`} target={c.target} /></h1>
          <E as="p" className="rise" value={b.text} path={`${p}.text`} target={c.target} multiline />
        </div>
      </section>
    )
  }
  return (
    <section className="hero">
      {/* Image d'ambiance derrière le texte : décorative pour les lecteurs d'écran. */}
      <Media m={b.image} size="hero" className="scene" alt="" priority />
      <div className="ct">
        {b.kicker && (
          <p className="loc rise">
            <Icon n="pin" s={16} />
            <E value={b.kicker} path={`${p}.kicker`} target={c.target} />
          </p>
        )}
        <h1 className="rise">
          <E value={b.title} path={`${p}.title`} target={c.target} />
          {b.subtitle && (
            <>
              {' '}
              <E as="em" value={b.subtitle} path={`${p}.subtitle`} target={c.target} />
            </>
          )}
        </h1>
        <E as="p" className="sub rise" value={b.text} path={`${p}.text`} target={c.target} multiline />
        <div className="ctas rise">
          {b.ctas?.map((x, j) => (
            <Btn key={j} link={x.link} locale={c.locale}>
              <E value={x.link?.label} path={`${p}.ctas.${j}.link.label`} target={c.target} /> <Icon n="arrow" s={18} />
            </Btn>
          ))}
        </div>
      </div>
      {!!b.quickLinks?.length && (
        <div className="qs">
          {b.quickLinks.map((q, j) => {
            const href = hrefOf(q.link, c.locale)
            return href ? (
              <Link key={j} href={href}>
                <Icon n={q.icon} s={19} />
                <E value={q.link?.label} path={`${p}.quickLinks.${j}.link.label`} target={c.target} />
              </Link>
            ) : null
          })}
        </div>
      )}
    </section>
  )
}

/* ------------------------------------------------------------ textImage */
function TextImage({ b, p, c }: P<'textImage'>) {
  return (
    <section className={`band welcome${th(b.theme)}`}>
      <div className="in grid">
        <div className={`wim${b.image2 ? ' duo' : ''}`} style={b.imagePosition === 'right' ? { order: 2 } : undefined}>
          <Media m={b.image} className="scene c1" />
          {b.image2 && <Media m={b.image2} className="scene c2" />}
        </div>
        <div>
          <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
          <E as="h2" value={b.title} path={`${p}.title`} target={c.target} style={{ marginBottom: 24 }} />
          <E as="p" className="lead" value={b.lead} path={`${p}.lead`} target={c.target} multiline />
          <RichText data={b.body} className="" />
          {!!b.facts?.length && (
            <div className="facts">
              {b.facts.map((f, j) => (
                <div key={j}>
                  {f.icon && <Icon n={f.icon} s={26} />}
                  <div>
                    <E as="b" value={f.title} path={`${p}.facts.${j}.title`} target={c.target} />
                    <E value={f.text} path={`${p}.facts.${j}.text`} target={c.target} />
                  </div>
                </div>
              ))}
            </div>
          )}
          {b.highlight?.word && (
            <div className="theme">
              <E as="b" value={b.highlight.word} path={`${p}.highlight.word`} target={c.target} />
              <E as="small" value={b.highlight.label} path={`${p}.highlight.label`} target={c.target} />
              <E value={b.highlight.text} path={`${p}.highlight.text`} target={c.target} />
            </div>
          )}
          {!!b.links?.length && (
            <div className="ctas" style={{ marginTop: 28 }}>
              {b.links.map((x, j) => (
                <Btn key={j} link={x.link} locale={c.locale} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------- categoryGrid */
function CategoryGrid({ b, p, c }: P<'categoryGrid'>) {
  const scenic = typeof b.background === 'object' && b.background !== null
  const items = b.items ?? []
  const tiles = (
    <div className="cats">
      {items.map((it, j) => (
        <Link key={j} className="cat" href={hrefOf(it.link, c.locale) || '#'}>
          <Media m={it.image} className="scene" />
          <div className="tx">
            <div>
              <div className="tt">
                {it.icon && <Icon n={it.icon} s={20} />}
                <E as="h3" value={it.title} path={`${p}.items.${j}.title`} target={c.target} />
              </div>
              <E as="p" value={it.text} path={`${p}.items.${j}.text`} target={c.target} />
            </div>
            <span className="go"><Icon n="arrow" s={18} /></span>
          </div>
        </Link>
      ))}
    </div>
  )
  const cta = b.cta?.label ? (
    <div className="lcta">
      <Btn link={b.cta} locale={c.locale}>
        <E value={b.cta.label} path={`${p}.cta.label`} target={c.target} /> <Icon n="arrow" s={18} />
      </Btn>
    </div>
  ) : null
  if (scenic) {
    // Variante « décor » : titre et liste des catégories à gauche, tuiles à droite.
    return (
      <section className="band explore scenic split" style={decor(b.background)}>
        <div className="in xsplit">
          <div className="xside">
            <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
            <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
            <E as="p" className="lead" value={b.intro} path={`${p}.intro`} target={c.target} multiline />
            <ul className="xlist">
              {items.map((it, j) => (
                <li key={j}>
                  <Link href={hrefOf(it.link, c.locale) || '#'}>
                    {it.icon && <span className="xi"><Icon n={it.icon} s={22} /></span>}
                    <span className="xt">{it.title}</span>
                    <Icon n="right" s={18} />
                  </Link>
                </li>
              ))}
            </ul>
            {cta}
          </div>
          {tiles}
        </div>
      </section>
    )
  }
  return (
    <section className={`band explore${th(b.theme)}`}>
      <div className="in">
        {(b.kicker || b.title || b.intro) && (
          <div className="headc">
            <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
            <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
            <E as="p" value={b.intro} path={`${p}.intro`} target={c.target} multiline />
          </div>
        )}
        {tiles}
        {cta}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- listings */
async function Listings({ b, p, c }: P<'listings'>) {
  const ids = b.source === 'manual' ? (b.manual ?? []).map((x) => (typeof x === 'object' ? x.id : x)) : undefined
  let items: Listing[] = await ContentSM.listings({
    locale: c.locale, draft: c.draft, user: c.user, type: b.listingType, featured: b.source === 'featured', ids, limit: b.limit ?? 6,
  })
  if (b.source === 'featured' && !items.length) {
    items = await ContentSM.listings({ locale: c.locale, draft: c.draft, user: c.user, type: b.listingType, limit: b.limit ?? 6 })
  }
  const cards = items.map((d) => <ListingCard key={d.id} d={d} locale={c.locale} ui={c.ui} />)
  const list =
    b.display === 'rail' ? (
      <Rail ui={{ prev: c.ui.prev, next: c.ui.next }}>{cards}</Rail>
    ) : b.display === 'mosaic' ? (
      <div className="xgrid">
        {items.slice(0, 5).map((d) => (
          <Link key={d.id} className="big" href={docPath('listings', d.slug, c.locale)}>
            <Media m={d.cover} className="scene" />
            {d.isDemo && <span className="demo">{c.ui.demoBadge}</span>}
            <div className="tx">
              <div>
                <h3>{d.title}</h3>
                {d.activity?.duration ? (
                  <p className="du"><Icon n="clock" s={15} />{d.activity.duration}</p>
                ) : (
                  <p>{d.excerpt}</p>
                )}
              </div>
              <span className="go"><Icon n="arrow" s={18} /></span>
            </div>
          </Link>
        ))}
      </div>
    ) : (
      <div className="cards">{cards}</div>
    )
  const scenic = typeof b.background === 'object' && b.background !== null
  return (
    // Carrousel ou décor : en-tête souligné, cartes arrondies, bouton centré (classe lst2).
    <section
      className={`band${b.display === 'rail' || scenic ? ' lst2' : ''}${scenic ? ` scenic${b.theme === 'green' || b.theme === 'dark' ? ' dk' : ''}` : th(b.theme)}`}
      style={scenic ? decor(b.background) : undefined}
    >
      <div className="in">
        <Head b={b} p={p} c={c} />
        {b.aside?.length ? (
          <div className="tgrid">
            <ul className="spec">
              {b.aside.map((s, j) => (
                <li key={j}>
                  <E as="b" value={s.name} path={`${p}.aside.${j}.name`} target={c.target} />
                  <E value={s.text} path={`${p}.aside.${j}.text`} target={c.target} />
                </li>
              ))}
            </ul>
            <div>{list}</div>
          </div>
        ) : (
          list
        )}
        {!items.length && <div className="empty">{c.ui.noResults}</div>}
        {b.cta?.label && (
          <div className="lcta">
            <Btn link={b.cta} locale={c.locale}>
              <E value={b.cta.label} path={`${p}.cta.label`} target={c.target} /> <Icon n="arrow" s={18} />
            </Btn>
          </div>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ duo */
function Duo({ b, p, c }: P<'duo'>) {
  return (
    <section className={`band duob${th(b.theme)}`}>
      <div className="in duo">
        {b.panels?.map((pn, i) => {
          const items = pn.items ?? []
          return (
            <div key={i} className="dpan" style={{ flexGrow: items.length + 2.4 }}>
              <div className="dtx">
                <E as="h2" value={pn.title} path={`${p}.panels.${i}.title`} target={c.target} />
                <E as="p" value={pn.text} path={`${p}.panels.${i}.text`} target={c.target} multiline />
                {pn.link?.label && (
                  <Btn link={pn.link} locale={c.locale}>
                    <E value={pn.link.label} path={`${p}.panels.${i}.link.label`} target={c.target} /> <Icon n="arrow" s={16} />
                  </Btn>
                )}
              </div>
              <ul className="dstrip">
                {items.map((it, j) => (
                  <li key={j} className={typeof it.image === 'object' && it.image ? 'dph' : 'dph none'}>
                    {typeof it.image === 'object' && it.image ? (
                      <Media m={it.image} className="scene" />
                    ) : (
                      <Icon n={it.icon || 'leaf'} s={30} />
                    )}
                    {it.name && <E as="span" value={it.name} path={`${p}.panels.${i}.items.${j}.name`} target={c.target} />}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ iconCards */
function IconCards({ b, p, c }: P<'iconCards'>) {
  const head = b.kicker || b.title || b.intro
  return (
    <section className={`band icx${th(b.theme)}`}>
      <div className={`in${head ? ' pwrap' : ''}`}>
        {head && (
          <div className="nhead">
            <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
            <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
            <E as="p" value={b.intro} path={`${p}.intro`} target={c.target} multiline />
          </div>
        )}
        <div className="plan">
          {b.items?.map((it, j) => {
            const href = hrefOf(it.link, c.locale)
            const inner = (
              <>
                <span className="n"><Icon n={it.icon} s={30} /></span>
                <E as="b" value={it.title} path={`${p}.items.${j}.title`} target={c.target} />
                <E as="span" value={it.text} path={`${p}.items.${j}.text`} target={c.target} multiline />
                {href && <span className="pgo" aria-hidden="true"><Icon n="arrow" s={16} /></span>}
              </>
            )
            return href ? (
              <Link key={j} href={href} className="pi">{inner}</Link>
            ) : (
              <div key={j} className="pi">{inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- featuredEvent */
function FeaturedEvent({ b, p, c }: P<'featuredEvent'>) {
  const ev = typeof b.event === 'object' ? (b.event as Event) : null
  if (!ev) return null
  const [main, ...more] = (b.images ?? []).filter(isMedia)
  return (
    <section className={`band fest${th(b.theme)}`}>
      {main && (
        <div className="fbg">
          <Media m={main} size="hero" className="scene" />
        </div>
      )}
      {more.length > 0 && (
        <div className="fthumbs">
          {more.map((m) => (
            <Media key={m.id} m={m} className="scene" />
          ))}
        </div>
      )}
      <div className="in fwrap">
        <div className="fcol">
          <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
          <h2>{ev.title}</h2>
          {(ev.dateLabel || ev.venue) && (
            <p className="fchips">
              {ev.dateLabel && (
                <span className="fchip sun">
                  <Icon n="calendar" s={18} />
                  {ev.dateLabel}
                </span>
              )}
              {ev.venue && (
                <span className="fchip">
                  <Icon n="pin" s={18} />
                  {ev.venue}
                </span>
              )}
            </p>
          )}
          {ev.excerpt && <p className="fx">{ev.excerpt}</p>}
          {b.countdown !== false && ev.startDate && (
            <Countdown
              start={ev.startDate}
              end={ev.endDate}
              title={<E value={b.countdownTitle} path={`${p}.countdownTitle`} target={c.target} />}
              live={<E value={b.countdownLive} path={`${p}.countdownLive`} target={c.target} />}
              units={{ days: c.ui.countdownDays, hours: c.ui.countdownHours, minutes: c.ui.countdownMinutes, seconds: c.ui.countdownSeconds }}
            />
          )}
          {b.rows?.length ? (
            <dl className="flist">
              {b.rows.map((r, j) => (
                <div key={j}>
                  <E as="dt" value={r.label} path={`${p}.rows.${j}.label`} target={c.target} />
                  <E as="dd" value={r.value} path={`${p}.rows.${j}.value`} target={c.target} />
                </div>
              ))}
            </dl>
          ) : null}
          <Btn link={b.cta} locale={c.locale} className="btn sun">
            <E value={b.cta?.label} path={`${p}.cta.label`} target={c.target} /> <Icon n="arrow" s={18} />
          </Btn>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- program */
function Program({ b, p, c }: P<'program'>) {
  const ev = typeof b.event === 'object' ? (b.event as Event) : null
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in">
        <Head b={b} p={p} c={c} />
        <ProgramTabs days={programDays(ev, c.locale)} emptyText={b.intro || ''} withLabel={c.ui.programWith} />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- video */
function VideoBlock({ b, p, c }: P<'video'>) {
  const embed = b.source !== 'file' ? parseVideoUrl(b.url) : null
  const file = b.source === 'file' && b.file && typeof b.file === 'object' ? (b.file as MediaDoc) : null
  const posterDoc = b.poster && typeof b.poster === 'object' ? (b.poster as MediaDoc) : null
  const poster = posterDoc?.sizes?.hero?.url || posterDoc?.url || embed?.thumbnail || null
  const ready = Boolean(embed || file?.url)
  return (
    <section className={`band${th(b.theme)}`} id="video">
      <div className="in vwrap">
        <Head b={b} p={p} c={c} />
        {ready ? (
          <figure className="vfig">
            <VideoPlayer
              embedSrc={embed?.src}
              fileSrc={file?.url}
              fileType={file?.mimeType}
              poster={poster}
              title={b.title || b.caption || c.ui.videoPlay}
              playLabel={c.ui.videoPlay}
            />
            <E as="figcaption" value={b.caption} path={`${p}.caption`} target={c.target} />
          </figure>
        ) : (
          // Pas encore de vidéo : on l'annonce, sans lecteur factice
          <div className={`vframe vempty${posterDoc ? ' has-img' : ''}`}>
            {posterDoc && <Media m={posterDoc} size="hero" className="media" />}
            <E as="p" value={b.emptyText} path={`${p}.emptyText`} target={c.target} />
          </div>
        )}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- artists */
async function ArtistsBlock({ b, p, c }: P<'artists'>) {
  const ref = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v as number))
  let ids: number[]
  if (b.source === 'manual') ids = (b.artists ?? []).map(ref)
  else {
    const evRef = b.event ? ref(b.event) : null
    // Le bloc n'a l'événement qu'à la profondeur 1 : on relit l'événement pour ses séances
    const ev = evRef ? await ContentSM.eventById(evRef, { locale: c.locale, draft: c.draft, user: c.user }) : null
    ids = eventArtistIds(ev)
  }
  const artists = await ContentSM.artistsByIds(ids, { locale: c.locale, draft: c.draft, user: c.user })
  return (
    <section className={`band${th(b.theme)}`} id="artistes">
      <div className="in">
        <Head b={b} p={p} c={c} />
        {artists.length ? (
          <ArtistGrid artists={artists} c={c} />
        ) : b.emptyText ? (
          <E as="p" className="note" value={b.emptyText} path={`${p}.emptyText`} target={c.target} />
        ) : (
          <p className="note">{c.ui.artistsSoon}</p>
        )}
      </div>
    </section>
  )
}

export function ArtistGrid({ artists, c }: { artists: Artist[]; c: Pick<Ctx, 'locale' | 'ui'> }) {
  return (
    <div className="artists">
      {artists.map((a) => (
        <Link key={a.id} className="artist" href={docPath('artists', a.slug, c.locale)}>
          <div className="ph">{a.photo ? <Media m={a.photo as MediaDoc} size="card" className="media" /> : <span aria-hidden="true">{a.name.slice(0, 1)}</span>}</div>
          {a.isDemo && <span className="demo">{c.ui.demoBadge}</span>}
          <b>{a.name}</b>
          <small>{[a.discipline, a.origin].filter(Boolean).join(' · ')}</small>
        </Link>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------- news */
async function News({ b, p, c }: P<'news'>) {
  const cat = typeof b.category === 'object' ? b.category?.id : b.category
  const { docs } = await ContentSM.posts({ locale: c.locale, draft: c.draft, user: c.user, limit: b.limit ?? 3, category: cat ?? null })
  const nl = b.newsletter?.enabled ? b.newsletter : null
  return (
    <section className={`band nws${th(b.theme)}`}>
      <div className={`in nwrap${nl ? ' withnl' : ''}`}>
        <div className="nhead">
          <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
          <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
          <E as="p" value={b.intro} path={`${p}.intro`} target={c.target} multiline />
          {b.cta?.label && (
            <Btn link={b.cta} locale={c.locale} className="btn nall">
              <E value={b.cta.label} path={`${p}.cta.label`} target={c.target} /> <Icon n="arrow" s={16} />
            </Btn>
          )}
        </div>
        <NewsGrid posts={docs} c={c} />
        {nl && (
          <aside className="nlcard" id="newsletter">
            <Icon n="mail" s={26} />
            <E as="h3" value={nl.title} path={`${p}.newsletter.title`} target={c.target} />
            <E as="p" value={nl.text} path={`${p}.newsletter.text`} target={c.target} multiline />
            <NewsletterForm
              compact
              locale={c.locale}
              labels={{ email: c.ui.formEmail, submit: c.ui.newsletterSubmit, sent: c.ui.newsletterSent, error: c.ui.newsletterError }}
            />
            <E as="p" className="note" value={nl.note} path={`${p}.newsletter.note`} target={c.target} />
          </aside>
        )}
      </div>
    </section>
  )
}

export function NewsGrid({ posts, c }: { posts: Post[]; c: Pick<Ctx, 'locale' | 'ui'> }) {
  if (!posts.length) return <div className="empty">{c.ui.noResults}</div>
  return (
    <div className="news">
      {posts.map((n) => (
        <Link key={n.id} href={docPath('posts', n.slug, c.locale)}>
          <div style={{ position: 'relative' }}>
            <Media m={n.cover} />
            {n.isDemo && <span className="demo" style={{ position: 'absolute', top: 12, left: 12 }}>{c.ui.demoBadge}</span>}
          </div>
          <div className="bd">
            <time dateTime={n.publishedAt ?? undefined}>{formatDate(n.publishedAt, c.locale)}</time>
            <h3>{n.title}</h3>
            <p>{n.excerpt}</p>
            <span className="more">{c.ui.readMore} <Icon n="arrow" s={16} /></span>
          </div>
        </Link>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------- gallery */
function Gallery({ b, p, c }: P<'gallery'>) {
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in">
        <Head b={b} p={p} c={c} />
        <LightboxGallery images={(b.images ?? []) as MediaDoc[]} ui={{ close: c.ui.close, prev: c.ui.prev, next: c.ui.next }} />
      </div>
    </section>
  )
}

/* -------------------------------------------------------- editorialRows */
function EditorialRows({ b, p, c }: P<'editorialRows'>) {
  const rows = b.rows ?? []
  // Sommaire (à partir de 4 rangées) : ancres stables #chapitre-1, #chapitre-2…
  const toc = rows.length >= 4
  const num = (j: number) => String(j + 1).padStart(2, '0')
  return (
    <section className={`band edr${th(b.theme)}`}>
      <div className="in">
        <Head b={b} p={p} c={c} />
        {toc && (
          <nav className="etoc">
            <ol>
              {rows.map((r, j) => (
                <li key={j}>
                  <a href={`#chapitre-${j + 1}`}>
                    <span>{num(j)}</span>
                    {r.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {rows.map((r, j) => (
          <article key={j} id={`chapitre-${j + 1}`} className={`row2${j % 2 ? ' rv' : ''}${r.image ? '' : ' noim'}`}>
            {r.image ? (
              <div className="im">
                <Media m={r.image} className="scene" />
              </div>
            ) : null}
            <div className="tx">
              <span className="num" aria-hidden="true">{num(j)}</span>
              <E as="h3" value={r.title} path={`${p}.rows.${j}.title`} target={c.target} />
              <E as="p" value={r.text} path={`${p}.rows.${j}.text`} target={c.target} multiline />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- guide */
function Guide({ b, p, c }: P<'guide'>) {
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in gdoc">
        <nav className="gnav">
          {b.sections?.map((s) => (
            <a key={s.anchor} href={`#${s.anchor}`}>{s.title}</a>
          ))}
        </nav>
        <div>
          {b.notice && (
            <p className="warn" style={{ marginTop: 0, marginBottom: 36 }}>
              <Icon n="alert" s={18} />
              <E value={b.notice} path={`${p}.notice`} target={c.target} />
            </p>
          )}
          {b.sections?.map((s, j) => (
            <section key={s.anchor} id={s.anchor} className="gsec">
              <h2><Icon n={s.icon} s={30} /><E value={s.title} path={`${p}.sections.${j}.title`} target={c.target} /></h2>
              <E as="p" value={s.intro} path={`${p}.sections.${j}.intro`} target={c.target} multiline style={{ color: 'var(--mute)' }} />
              {!!s.items?.length && (
                <div className="opts">
                  {s.items.map((it, k) => (
                    <div key={k}>
                      <b><Icon n={it.icon} s={20} /><E value={it.title} path={`${p}.sections.${j}.items.${k}.title`} target={c.target} /></b>
                      <E as="p" value={it.text} path={`${p}.sections.${j}.items.${k}.text`} target={c.target} multiline />
                    </div>
                  ))}
                </div>
              )}
              {!!s.checklist?.length && <Checklist id={s.anchor} items={s.checklist.map((x) => x.label)} />}
              {!!s.links?.length && (
                <div className="ctas" style={{ marginTop: 20 }}>
                  {s.links.map((x, k) => <Btn key={k} link={x.link} locale={c.locale} />)}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- partners */
const PARTNER_CATS = ['institutional', 'sponsor', 'media', 'tourism'] as const
async function Partners({ b, p, c }: P<'partners'>) {
  const all = await ContentSM.partners()
  const catLabel: Record<string, string> = {
    institutional: c.ui.partnersInstitutional,
    sponsor: c.ui.partnersSponsor,
    media: c.ui.partnersMedia,
    tourism: c.ui.partnersTourism,
  }
  const slots = b.emptySlots ?? 4
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in">
        <Head b={b} p={p} c={c} />
        {PARTNER_CATS.map((cat) => {
          const list: Partner[] = all.filter((x) => x.category === cat)
          if (!list.length && !slots) return null
          return (
            <div className="prow" key={cat}>
              <h3>{catLabel[cat]}</h3>
              <div className="slots">
                {list.map((x) => {
                  const inner = x.logo ? <Media m={x.logo} className="media" alt={x.name} /> : x.name
                  return x.url ? (
                    <a key={x.id} href={x.url} target="_blank" rel="noreferrer" title={x.name} className="plogo">
                      {inner}
                    </a>
                  ) : (
                    <div key={x.id} title={x.name} className="plogo">
                      {inner}
                    </div>
                  )
                })}
                {Array.from({ length: Math.max(0, slots - list.length) }).map((_, k) => (
                  <div key={k}>{b.emptySlotLabel}</div>
                ))}
              </div>
            </div>
          )
        })}
        {b.ctaText && (
          <div className="pcta">
            <E as="p" value={b.ctaText} path={`${p}.ctaText`} target={c.target} />
            <a className="btn" href="#contact"><E value={b.ctaLabel} path={`${p}.ctaLabel`} target={c.target} /></a>
          </div>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ map */
async function MapBlock({ b, p, c }: P<'map'>) {
  const items = await ContentSM.listings({ locale: c.locale, draft: c.draft, user: c.user, withGeo: true, limit: 500 })
  const types: string[] = b.types?.length ? b.types : LISTING_TYPE_VALUES
  const tax = await getTaxonomies(c.locale)
  const points = mapPoints(items.filter((d) => types.includes(d.type)), c.locale)
  const labels = Object.fromEntries(types.map((t) => [t, tax.typeLabel[t as keyof typeof tax.typeLabel] ?? t]))
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in">
        <Head b={b} p={p} c={c} />
        <MapView points={points} token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN} typeLabels={labels} labels={mapLabels(c.ui)} note={c.ui.mapNote} />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ cta */
function Cta({ b, p, c }: P<'cta'>) {
  return (
    <section className="final">
      <Media m={b.image} size="hero" className="scene" />
      <div className="ct">
        <E as="p" className="kick" value={b.kicker} path={`${p}.kicker`} target={c.target} />
        <E as="h2" value={b.title} path={`${p}.title`} target={c.target} />
        <E as="p" value={b.text} path={`${p}.text`} target={c.target} multiline />
        <div className="ctas">
          {b.links?.map((x, j) => (
            <Btn key={j} link={x.link} locale={c.locale}>
              <E value={x.link?.label} path={`${p}.links.${j}.link.label`} target={c.target} /> <Icon n="arrow" s={18} />
            </Btn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- contactForm */
function ContactForm({ b, p, c }: P<'contactForm'>) {
  return (
    <section className={`band${th(b.theme)}`} id="contact">
      <div className="in" style={{ maxWidth: 720 }}>
        <Head b={b} p={p} c={c} />
        <RequestForm kind={b.kind === 'partner' ? 'partner' : 'contact'} locale={c.locale} labels={{ ...c.ui, formSuccess: b.successMessage || c.ui.formSuccess }} />
      </div>
    </section>
  )
}

/* ------------------------------------------------------- submissionForm */
async function SubmissionFormBlock({ b, p, c }: P<'submissionForm'>) {
  const tax = await getTaxonomies(c.locale)
  const types = LISTING_TYPE_VALUES.map((value) => ({ value, label: tax.typeLabel[value] }))
  return (
    <section className={`band${th(b.theme)}`} id="proposer">
      <div className="in" style={{ maxWidth: 820 }}>
        <Head b={b} p={p} c={c} />
        <SubmissionForm locale={c.locale} ui={c.ui} types={types} rightsText={b.rightsText || ''} successMessage={b.successMessage || c.ui.formSuccess} />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- newsletter */
function NewsletterBlock({ b, p, c }: P<'newsletter'>) {
  return (
    <section className={`band${th(b.theme)}`} id="newsletter">
      <div className="in nl">
        <Head b={b} p={p} c={c} />
        <NewsletterForm
          locale={c.locale}
          labels={{ email: c.ui.formEmail, submit: c.ui.newsletterSubmit, sent: b.successMessage || c.ui.newsletterSent, error: c.ui.newsletterError }}
        />
        <E as="p" className="note" value={b.note} path={`${p}.note`} target={c.target} />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- richContent */
function RichContent({ b }: P<'richContent'>) {
  return (
    <section className={`band${th(b.theme)}`}>
      <div className="in">
        <RichText data={b.content} />
      </div>
    </section>
  )
}

/* ============================================================ registry */
const REGISTRY: { [K in Block['blockType']]: (props: P<K>) => React.ReactNode | Promise<React.ReactNode> } = {
  hero: Hero,
  textImage: TextImage,
  categoryGrid: CategoryGrid,
  listings: Listings,
  duo: Duo,
  iconCards: IconCards,
  featuredEvent: FeaturedEvent,
  program: Program,
  news: News,
  gallery: Gallery,
  editorialRows: EditorialRows,
  guide: Guide,
  partners: Partners,
  map: MapBlock,
  cta: Cta,
  contactForm: ContactForm,
  submissionForm: SubmissionFormBlock,
  video: VideoBlock,
  artists: ArtistsBlock,
  newsletter: NewsletterBlock,
  richContent: RichContent,
}

export function RenderBlocks({ blocks, c, adminHref }: { blocks: Page['layout']; c: Ctx; adminHref: string }) {
  return (
    <>
      {(blocks ?? []).map((b, i) => {
        const Comp = REGISTRY[b.blockType] as (props: { b: Block; p: string; c: Ctx }) => React.ReactNode
        return (
          <BlockFrame key={b.id ?? i} label={BLOCK_LABEL[b.blockType]} href={adminHref}>
            <Comp b={b} p={`layout.${i}`} c={c} />
          </BlockFrame>
        )
      })}
    </>
  )
}
