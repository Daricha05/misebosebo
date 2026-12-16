'use client'
/**
 * « Mon voyage » : favoris enregistrés dans le navigateur (localStorage), sans compte.
 * Un seul magasin partagé par les boutons cœur, le compteur de l'en-tête et la page /trip.
 */
import React, { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { Listing } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { tripListings } from '@/app/(frontend)/actions'
import { ListingCard } from './ListingCard'
import { Icon } from './ui'

/* -------------------------------------------------------------- magasin */
const KEY = 'fito-trip'
const EMPTY: number[] = []
let ids: number[] | null = null
const listeners = new Set<() => void>()

const load = (): number[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.filter((n) => Number.isInteger(n) && n > 0) : []
  } catch {
    return []
  }
}
const snapshot = () => (ids ??= load())
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  // Synchronisation entre onglets
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      ids = load()
      listeners.forEach((l) => l())
    }
  }
  addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    removeEventListener('storage', onStorage)
  }
}
const save = (next: number[]) => {
  ids = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* navigation privée : la liste reste en mémoire pour la session */
  }
  listeners.forEach((l) => l())
}

export const useTrip = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY)

/* --------------------------------------------------------------- toast */
const TOAST = 'fito-toast'
export const toast = (msg: string) => dispatchEvent(new CustomEvent(TOAST, { detail: msg }))

export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; n: number } | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const on = (e: Event) => {
      clearTimeout(timer)
      setMsg((m) => ({ text: String((e as CustomEvent).detail), n: (m?.n ?? 0) + 1 }))
      timer = setTimeout(() => setMsg(null), 2600)
    }
    addEventListener(TOAST, on)
    return () => {
      clearTimeout(timer)
      removeEventListener(TOAST, on)
    }
  }, [])
  return (
    <div role="status" aria-live="polite">
      {msg && (
        <div className="toast" key={msg.n}>
          {msg.text}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------- bouton cœur */
export type TripLabels = { tripAdd: string; tripAdded: string; tripRemoved: string }

export function FavButton({ id, title, ui, variant = 'icon' }: { id: number; title?: string; ui: TripLabels; variant?: 'icon' | 'button' }) {
  const trip = useTrip()
  const on = trip.includes(id)
  const toggle = () => {
    save(on ? trip.filter((x) => x !== id) : [...trip, id])
    toast(on ? ui.tripRemoved : ui.tripAdded)
  }
  const label = on ? ui.tripAdded : ui.tripAdd
  if (variant === 'button') {
    return (
      <button type="button" className={`btn soft fav-btn${on ? ' on' : ''}`} onClick={toggle} aria-pressed={on}>
        <Icon n="heart" s={17} />
        {label}
      </button>
    )
  }
  return (
    <button type="button" className={`fav${on ? ' on' : ''}`} onClick={toggle} aria-pressed={on} aria-label={title ? `${label} : ${title}` : label} title={label}>
      <Icon n="heart" s={19} />
    </button>
  )
}

/* ---------------------------------------------- lien de l'en-tête (compteur) */
export function TripLink({ locale, label }: { locale: string; label: string }) {
  const n = useTrip().length
  return (
    <Link className="ib" href={`/${locale}/trip`} aria-label={n ? `${label} (${n})` : label} title={label}>
      <Icon n="heart" />
      {n > 0 && <span className="cnt" aria-hidden="true">{n}</span>}
    </Link>
  )
}

/* ------------------------------------------------------- page /trip */
export function TripView({ locale, ui }: { locale: Locale; ui: Record<string, string> }) {
  const mine = useTrip()
  const params = useSearchParams()
  const shared = params.get('ids')
  const sharedIds = shared ? shared.split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0) : null
  const wanted = sharedIds ?? mine
  const key = wanted.join(',')
  const [items, setItems] = useState<Listing[] | null>(null)

  useEffect(() => {
    let alive = true
    if (!key) {
      setItems([])
      return
    }
    tripListings(key.split(',').map(Number), locale).then((r) => alive && setItems(r))
    return () => {
      alive = false
    }
  }, [key, locale])

  const share = async () => {
    const url = `${location.origin}/${locale}/trip?ids=${mine.join(',')}`
    try {
      if (navigator.share) await navigator.share({ title: ui.trip, url })
      else {
        await navigator.clipboard.writeText(url)
        toast(ui.tripCopied)
      }
    } catch {
      /* partage annulé */
    }
  }

  const visible = sharedIds ? items : items?.filter((d) => mine.includes(d.id))

  return (
    <section className="band">
      <div className="in">
        <div className="head">
          <div>{sharedIds && <h2>{ui.tripShared}</h2>}</div>
          <div className="ctas">
            {sharedIds ? (
              <>
                <button type="button" className="btn" onClick={() => { save([...new Set([...mine, ...sharedIds])]); toast(ui.tripAdded) }}>
                  <Icon n="heart" s={17} /> {ui.tripSaveAll}
                </button>
                <Link className="btn soft" href={`/${locale}/trip`}>{ui.tripMine}</Link>
              </>
            ) : (
              mine.length > 0 && (
                <button type="button" className="btn soft" onClick={share}>
                  <Icon n="link" s={17} /> {ui.tripShare}
                </button>
              )
            )}
          </div>
        </div>
        {visible === null || visible === undefined ? (
          <div className="cards" aria-busy="true" />
        ) : visible.length ? (
          <div className="cards">
            {visible.map((d) => (
              <ListingCard key={d.id} d={d} locale={locale} ui={ui} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <Icon n="heart" s={34} />
            <p style={{ margin: '12px 0 0' }}>{ui.tripEmpty}</p>
          </div>
        )}
      </div>
    </section>
  )
}
