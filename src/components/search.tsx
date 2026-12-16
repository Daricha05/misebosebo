'use client'
/**
 * Recherche globale : bouton loupe de l'en-tête + touche « / » → overlay plein écran.
 * Résultats groupés (pages, fiches, événements, actualités), navigation au clavier (↑ ↓ Entrée Échap).
 */
import React, { useEffect, useId, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { search } from '@/app/(frontend)/actions'
import type { SearchGroup, SearchKind } from '@/services/search/SearchSA'
import { Icon } from './ui'

export type SearchLabels = Record<
  'search' | 'searchTitle' | 'searchHint' | 'searchPopular' | 'searchNone' | 'searchKeys' | 'searchPages' | 'searchListings' | 'searchEvents' | 'searchNews' | 'demoBadge' | 'close',
  string
>

const GROUP_LABEL: Record<SearchKind, keyof SearchLabels> = {
  pages: 'searchPages',
  listings: 'searchListings',
  events: 'searchEvents',
  posts: 'searchNews',
}

/** Vrai si l'utilisateur est en train de saisir du texte (y compris l'édition en ligne). */
const typing = (el: EventTarget | null) =>
  el instanceof HTMLElement && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)

export function SearchButton({ locale, ui }: { locale: string; ui: SearchLabels }) {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !typing(e.target)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const close = () => {
    setOpen(false)
    btn.current?.focus()
  }

  return (
    <>
      <button ref={btn} type="button" className="ib" onClick={() => setOpen(true)} aria-label={ui.searchTitle} title={`${ui.searchTitle} ( / )`} aria-haspopup="dialog">
        <Icon n="search" />
      </button>
      {open && <SearchOverlay locale={locale} ui={ui} close={close} />}
    </>
  )
}

function SearchOverlay({ locale, ui, close }: { locale: string; ui: SearchLabels; close: () => void }) {
  const router = useRouter()
  const listId = useId()
  const [q, setQ] = useState('')
  const [groups, setGroups] = useState<SearchGroup[] | null>(null)
  const [active, setActive] = useState(0)
  const reqId = useRef(0)

  // Bloque le défilement de la page sous l'overlay
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Requête serveur avec anti-rebond ; les réponses périmées sont ignorées
  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) {
      setGroups(null)
      return
    }
    const id = ++reqId.current
    const t = setTimeout(async () => {
      const r = await search(term, locale)
      if (id === reqId.current) {
        setGroups(r)
        setActive(0)
      }
    }, 180)
    return () => clearTimeout(t)
  }, [q, locale])

  const flat = (groups ?? []).flatMap((g) => g.hits)
  const go = (href: string) => {
    close()
    router.push(href)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown' && flat.length) {
      e.preventDefault()
      setActive((a) => (a + 1) % flat.length)
    } else if (e.key === 'ArrowUp' && flat.length) {
      e.preventDefault()
      setActive((a) => (a - 1 + flat.length) % flat.length)
    } else if (e.key === 'Enter' && flat[active]) {
      e.preventDefault()
      go(flat[active].href)
    }
  }

  // Garde l'option active visible
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, listId])

  const popular = ui.searchPopular.split(',').map((s) => s.trim()).filter(Boolean)
  let index = -1

  return (
    <div className="so" role="dialog" aria-modal="true" aria-label={ui.searchTitle} onKeyDown={onKeyDown}>
      <div className="top">
        <label className="sbox">
          <Icon n="search" s={20} />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={ui.search}
            aria-label={ui.search}
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={flat.length ? `${listId}-${active}` : undefined}
            autoComplete="off"
            enterKeyHint="go"
          />
        </label>
        <button type="button" className="ib" onClick={close} aria-label={ui.close}>
          <Icon n="x" s={22} />
        </button>
      </div>
      <div className="sres" id={listId} role="listbox" aria-label={ui.searchTitle}>
        {groups === null ? (
          <>
            <h4>{ui.searchHint}</h4>
            <div className="chips">
              {popular.map((p) => (
                <button key={p} type="button" className="chip" onClick={() => setQ(p)}>
                  {p}
                </button>
              ))}
            </div>
            <p className="note skeys">{ui.searchKeys}</p>
          </>
        ) : !flat.length ? (
          <div className="empty">{ui.searchNone}</div>
        ) : (
          groups.map((g) => (
            <div key={g.kind} role="group" aria-label={ui[GROUP_LABEL[g.kind]]}>
              <h4>
                {ui[GROUP_LABEL[g.kind]]} · {g.hits.length}
              </h4>
              {g.hits.map((h) => {
                const i = ++index
                return (
                  <a
                    key={h.id}
                    id={`${listId}-${i}`}
                    href={h.href}
                    role="option"
                    aria-selected={i === active}
                    className={i === active ? 'on' : undefined}
                    onMouseMove={() => setActive(i)}
                    onClick={(e) => {
                      e.preventDefault()
                      go(h.href)
                    }}
                  >
                    {h.img ? (
                      <span className="scene">
                        <img className="img" src={h.img} alt="" loading="lazy" />
                      </span>
                    ) : (
                      <span className="scene ph0">
                        <Icon n="arrow" />
                      </span>
                    )}
                    <span>
                      <b>{h.title}</b>
                      {(h.meta || h.isDemo) && <small>{[h.meta, h.isDemo ? ui.demoBadge : ''].filter(Boolean).join(' · ')}</small>}
                    </span>
                    <Icon n="arrow" s={18} />
                  </a>
                )
              })}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
