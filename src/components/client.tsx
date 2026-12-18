'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { Icon, Logo } from './ui'
import { Editable } from './edit/Editable'
import { submitRequest } from '@/app/(frontend)/actions'
import { LOCALES } from '@/i18n/locales'
import { SearchButton, type SearchLabels } from './search'
import { TripLink } from './trip'

/* ---------------------------------------------------------- Live preview */
export function LivePreviewListener({ serverURL }: { serverURL: string }) {
  const router = useRouter()
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
}

/* ------------------------------------------------------- Langue (FR/EN/MG) */
export function LangSwitch({ locale }: { locale: string }) {
  const path = usePathname() || '/'
  const rest = path.split('/').slice(2).join('/')
  return (
    <div className="lang" role="group" aria-label="Langue">
      {LOCALES.map((l) => (
        <Link key={l.code} className={l.code === locale ? 'on' : ''} href={`/${l.code}${rest ? '/' + rest : ''}`} aria-current={l.code === locale ? 'true' : undefined} style={{ display: 'grid', placeItems: 'center', minWidth: 38, height: 38, borderRadius: 999, fontSize: 12.5, fontWeight: 700, textDecoration: 'none' }}>
          {l.code.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------- En-tête */
export type NavLink = { href: string; label: string; path: string; icon?: string | null }
export type NavItem = NavLink & { children?: NavLink[] }

export function SiteHeader({
  locale,
  siteName,
  tagline,
  logo,
  nav,
  banner,
  ui,
}: {
  locale: string
  siteName: string
  tagline: string
  logo?: string | null
  nav: NavItem[]
  banner?: string | null
  ui: SearchLabels & { trip: string }
}) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [bar, setBar] = useState(true)
  const [drop, setDrop] = useState<number | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const path = usePathname()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    setOpen(false)
    setDrop(null)
  }, [path])
  // Menu déroulant : fermeture par Échap ou clic en dehors.
  useEffect(() => {
    if (drop === null) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setDrop(null)
    const out = (e: PointerEvent) => !navRef.current?.contains(e.target as Node) && setDrop(null)
    addEventListener('keydown', key)
    addEventListener('pointerdown', out)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('pointerdown', out)
    }
  }, [drop])
  const target = { global: 'header' as const }
  return (
    <>
      <header className={`hd${solid || open ? ' on' : ''}`}>
        {banner && bar && (
          <div className="dbar">
            <span>{banner}</span>
            <button onClick={() => setBar(false)} aria-label="Fermer">
              <Icon n="x" s={16} />
            </button>
          </div>
        )}
        <div className="hrow">
          <Link className="logo" href={`/${locale}`} aria-label={siteName}>
            <Logo src={logo} />
            <span>
              <b>{siteName}</b>
              <small>{tagline}</small>
            </span>
          </Link>
          <nav className="nav" aria-label="Navigation principale" ref={navRef}>
            {nav.map((n, i) =>
              n.children?.length ? (
                <div key={i} className={`dd${drop === i ? ' open' : ''}`} onMouseEnter={() => setDrop(i)} onMouseLeave={() => setDrop(null)}>
                  <button
                    type="button"
                    className={n.children.some((x) => x.href === path) ? 'act' : ''}
                    aria-expanded={drop === i}
                    aria-controls={`dd-${i}`}
                    onClick={() => setDrop(drop === i ? null : i)}
                  >
                    <Editable value={n.label} path={n.path} target={target} />
                    <Icon n="down" s={16} />
                  </button>
                  <div className="ddp" id={`dd-${i}`}>
                    {n.children.map((x, j) => (
                      <Link key={j} href={x.href} className={path === x.href ? 'act' : ''} tabIndex={drop === i ? 0 : -1}>
                        {x.icon && <Icon n={x.icon} s={18} />}
                        <Editable value={x.label} path={x.path} target={target} />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={i} href={n.href} className={`${path === n.href ? 'act' : ''}${n.icon ? ' ico' : ''}`} aria-label={n.icon ? n.label : undefined}>
                  {n.icon ? <Icon n={n.icon} s={20} /> : <Editable value={n.label} path={n.path} target={target} />}
                </Link>
              ),
            )}
          </nav>
          <div className="tools">
            <SearchButton locale={locale} ui={ui} />
            <TripLink locale={locale} label={ui.trip} />
            <Link className="ib tmap" href={`/${locale}/map`} aria-label="Carte">
              <Icon n="map" />
            </Link>
            <LangSwitch locale={locale} />
            <button className="ib burger" onClick={() => setOpen(true)} aria-label="Menu">
              <Icon n="menu" s={22} />
            </button>
          </div>
        </div>
      </header>
      <div className={`mm${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="top">
          <span className="logo">
            <Logo src={logo} />
            <span>
              <b>{siteName}</b>
            </span>
          </span>
          <button className="ib" onClick={() => setOpen(false)} aria-label="Fermer">
            <Icon n="x" s={22} />
          </button>
        </div>
        <nav>
          {nav.map((n, i) =>
            n.children?.length ? (
              <div key={i} className="mmg">
                <p>{n.label}</p>
                {n.children.map((x, j) => (
                  <Link key={j} href={x.href} tabIndex={open ? 0 : -1}>
                    {x.icon && <Icon n={x.icon} s={20} />}
                    {x.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link key={i} className="mmt" href={n.href} tabIndex={open ? 0 : -1}>
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="bot">
          <LangSwitch locale={locale} />
        </div>
      </div>
    </>
  )
}

export function MobileNav({ items }: { items: { href: string; label: string; icon: string }[] }) {
  const path = usePathname()
  if (!items.length) return null
  return (
    <nav className="bn" aria-label="Accès rapide">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className={path === i.href ? 'act' : ''}>
          <Icon n={i.icon} s={22} />
          {i.label}
        </Link>
      ))}
    </nav>
  )
}

/* ------------------------------------------------- Formulaire de demande */
export function RequestForm({
  kind,
  listingId,
  locale,
  labels,
}: {
  kind: 'contact' | 'booking' | 'partner'
  listingId?: number
  locale: string
  labels: Record<string, string>
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setState('sending')
    const r = await submitRequest({
      kind,
      listingId: listingId ?? null,
      name: String(f.get('name') || ''),
      email: String(f.get('email') || ''),
      phone: String(f.get('phone') || ''),
      dates: String(f.get('dates') || ''),
      guests: f.get('guests') ? Number(f.get('guests')) : null,
      message: String(f.get('message') || ''),
      website: String(f.get('website') || ''),
      locale,
    })
    setState(r.ok ? 'ok' : 'error')
  }
  if (state === 'ok') return <p className="ok" role="status">{labels.formSuccess}</p>
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        {labels.formName} *<input name="name" required autoComplete="name" />
      </label>
      <label>
        {labels.formEmail} *<input name="email" type="email" required autoComplete="email" />
      </label>
      {kind === 'booking' && (
        <>
          <label>
            {labels.formDates}
            <input name="dates" />
          </label>
          <label>
            {labels.formGuests}
            <input name="guests" type="number" min={1} defaultValue={2} />
          </label>
        </>
      )}
      <label>
        {labels.formMessage} *<textarea name="message" required />
      </label>
      {state === 'error' && <p className="err" role="alert">{labels.formError}</p>}
      <button className="btn" type="submit" disabled={state === 'sending'}>
        {labels.formSend} <Icon n="arrow" s={18} />
      </button>
    </form>
  )
}

/* ----------------------------------------------------- Programme (onglets) */
export type ProgramSession = {
  period?: string | null
  time?: string | null
  title?: string | null
  venue?: string | null
  /** Fiche de l'annuaire reliée à la séance */
  venueHref?: string | null
  description?: string | null
  artists?: { name: string; href: string }[]
}
export type ProgramDay = { date: string; weekday: string; day: string; month: string; title?: string | null; sessions: ProgramSession[] }

export function ProgramTabs({ days, emptyText, withLabel = '' }: { days: ProgramDay[]; emptyText: string; withLabel?: string }) {
  const [d, setD] = useState(0)
  if (!days.length) return <p className="note">{emptyText}</p>
  const cur = days[d]
  return (
    <div>
      <div className="tabs" role="tablist">
        {days.map((x, i) => (
          <button key={x.date} role="tab" aria-selected={i === d} className={i === d ? 'on' : ''} onClick={() => setD(i)}>
            <small>{x.weekday}</small>
            <b>{x.day}</b>
            <span>{x.month}</span>
          </button>
        ))}
      </div>
      <div className="pday" key={d} role="tabpanel">
        <div>
          <h3>{cur.title || cur.weekday}</h3>
        </div>
        <div>
          {cur.sessions.length ? (
            cur.sessions.map((s, i) => (
              <div className="slot" key={i}>
                <h4>{s.period}</h4>
                <dl>
                  {s.title && (<><dt>•</dt><dd style={{ fontStyle: 'normal', color: 'inherit' }}>{s.title}</dd></>)}
                  {s.time && (<><dt>⏱</dt><dd>{s.time}</dd></>)}
                  {s.venue && (<><dt>⌖</dt><dd>{s.venueHref ? <Link href={s.venueHref}>{s.venue}</Link> : s.venue}</dd></>)}
                  {!!s.artists?.length && (
                    <>
                      <dt>♪</dt>
                      <dd className="with">
                        {withLabel && <span>{withLabel} </span>}
                        {s.artists.map((a, j) => (
                          <React.Fragment key={a.href}>
                            {j > 0 && ', '}
                            <Link href={a.href}>{a.name}</Link>
                          </React.Fragment>
                        ))}
                      </dd>
                    </>
                  )}
                  {s.description && (<><dt>…</dt><dd>{s.description}</dd></>)}
                </dl>
              </div>
            ))
          ) : (
            <p className="note">{emptyText}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------- Liste à cocher (guide pratique) */
export function Checklist({ id, items }: { id: string; items: string[] }) {
  const [done, setDone] = useState<number[]>([])
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem('chk-' + id) || '[]'))
    } catch {}
  }, [id])
  const tog = (i: number) => {
    const n = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    setDone(n)
    try {
      localStorage.setItem('chk-' + id, JSON.stringify(n))
    } catch {}
  }
  return (
    <>
      <div className="prog">
        <i style={{ width: `${items.length ? (done.length / items.length) * 100 : 0}%` }} />
      </div>
      <ul className="chk">
        {items.map((x, i) => (
          <li key={i} className={done.includes(i) ? 'dn' : ''}>
            <label>
              <input type="checkbox" checked={done.includes(i)} onChange={() => tog(i)} />
              <span>{x}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}
