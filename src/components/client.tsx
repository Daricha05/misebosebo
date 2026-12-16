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
import 'mapbox-gl/dist/mapbox-gl.css'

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
export type NavItem = { href: string; label: string; path: string }

export function SiteHeader({
  locale,
  siteName,
  tagline,
  nav,
  banner,
  ui,
}: {
  locale: string
  siteName: string
  tagline: string
  nav: NavItem[]
  banner?: string | null
  ui: SearchLabels & { trip: string }
}) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [bar, setBar] = useState(true)
  const path = usePathname()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [path])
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
            <Logo />
            <span>
              <b>{siteName}</b>
              <small>{tagline}</small>
            </span>
          </Link>
          <nav className="nav" aria-label="Navigation principale">
            {nav.map((n, i) => (
              <Link key={i} href={n.href} className={path === n.href ? 'act' : ''}>
                <Editable value={n.label} path={n.path} target={target} />
              </Link>
            ))}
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
            <Logo />
            <span>
              <b>{siteName}</b>
            </span>
          </span>
          <button className="ib" onClick={() => setOpen(false)} aria-label="Fermer">
            <Icon n="x" s={22} />
          </button>
        </div>
        <nav>
          {nav.map((n, i) => (
            <Link key={i} href={n.href} tabIndex={open ? 0 : -1}>
              {n.label}
            </Link>
          ))}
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

/* ------------------------------------------------------ Carte (Mapbox) */
export type MapPoint = { id: number; lat: number; lng: number; title: string; type: string; href: string; excerpt?: string | null }
const COLORS: Record<string, string> = { place: '#245B46', restaurant: '#B94E35', stay: '#171916', activity: '#d98a26', artisan: '#8a5a36' }

export function MapView({ points, token, typeLabels, note }: { points: MapPoint[]; token?: string; typeLabels: Record<string, string>; note?: string | null }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState<string[]>(Object.keys(typeLabels))
  const markers = useRef<{ type: string; el: HTMLElement }[]>([])

  useEffect(() => {
    if (!token || !box.current) return
    let map: { remove: () => void } | null = null
    let cancelled = false
    ;(async () => {
      const mapboxgl = (await import('mapbox-gl')).default
      if (cancelled || !box.current) return
      mapboxgl.accessToken = token
      // Centre par défaut : Manakara (22°09′S, 48°00′E)
      const m = new mapboxgl.Map({ container: box.current, style: 'mapbox://styles/mapbox/outdoors-v12', center: [48.0, -22.15], zoom: 9 })
      map = m
      m.addControl(new mapboxgl.NavigationControl(), 'top-right')
      const bounds = new mapboxgl.LngLatBounds()
      markers.current = points.map((p) => {
        const popup = new mapboxgl.Popup({ offset: 18 }).setHTML(
          `<b>${escapeHtml(p.title)}</b>${p.excerpt ? `<span>${escapeHtml(p.excerpt)}</span><br/>` : ''}<a href="${p.href}">→</a>`,
        )
        const mk = new mapboxgl.Marker({ color: COLORS[p.type] || '#245B46' }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(m)
        bounds.extend([p.lng, p.lat])
        return { type: p.type, el: mk.getElement() }
      })
      if (points.length > 1) m.fitBounds(bounds, { padding: 60, maxZoom: 13 })
    })()
    return () => {
      cancelled = true
      map?.remove()
    }
  }, [points, token])

  useEffect(() => {
    markers.current.forEach((m) => (m.el.style.display = on.includes(m.type) ? '' : 'none'))
  }, [on, points])

  return (
    <div>
      <div className="chips" style={{ marginBottom: 16 }}>
        {Object.entries(typeLabels).map(([k, l]) => (
          <button key={k} className={`chip${on.includes(k) ? ' on' : ''}`} aria-pressed={on.includes(k)} onClick={() => setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k])}>
            <i style={{ background: COLORS[k] }} />
            {l}
          </button>
        ))}
      </div>
      <div className="mapbox" ref={box}>
        {!token && (
          <div className="fallback">
            <p>
              Carte Mapbox : ajoutez <code>NEXT_PUBLIC_MAPBOX_TOKEN</code> dans <code>.env</code>.
              <br />
              {points.length} point(s) avec coordonnées vérifiées.
            </p>
          </div>
        )}
      </div>
      {note && <p className="note">{note}</p>}
    </div>
  )
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/* ----------------------------------------------------- Programme (onglets) */
export type ProgramDay = { date: string; weekday: string; day: string; month: string; title?: string | null; sessions: { period?: string | null; time?: string | null; title?: string | null; venue?: string | null; description?: string | null }[] }

export function ProgramTabs({ days, emptyText }: { days: ProgramDay[]; emptyText: string }) {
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
                  {s.venue && (<><dt>⌖</dt><dd>{s.venue}</dd></>)}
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
