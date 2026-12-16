'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import type { Media as MediaDoc } from '@/payload-types'
import { Icon, isMedia, Media } from './ui'

type NavLabels = { close: string; prev: string; next: string }

/* ------------------------------------------------------------- Lightbox */
/** Grille d'images (classe `.gal`) ; un clic ouvre la visionneuse plein écran (← → Échap, balayage). */
export function LightboxGallery({ images, ui }: { images: (number | MediaDoc | null | undefined)[]; ui: NavLabels }) {
  const list = images.filter(isMedia).filter((m) => m.url)
  const [open, setOpen] = useState<number | null>(null)
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const last = useRef(0)

  const close = useCallback(() => {
    setOpen(null)
    thumbs.current[last.current]?.focus()
  }, [])
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length])

  useEffect(() => {
    if (open === null) return
    last.current = open
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') move(1)
      else if (e.key === 'ArrowLeft') move(-1)
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      removeEventListener('keydown', onKey)
    }
  }, [open, close, move])

  // Balayage horizontal sur mobile
  const touchX = useRef<number | null>(null)
  const onTouchStart = (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  if (!list.length) return null
  const cur = open === null ? null : list[open]

  return (
    <>
      <div className="gal">
        {list.map((m, i) => (
          <button key={m.id} type="button" className="gbtn" ref={(el) => { thumbs.current[i] = el }} onClick={() => setOpen(i)} aria-label={m.alt || `${i + 1} / ${list.length}`}>
            <Media m={m} />
          </button>
        ))}
      </div>
      {cur && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={cur.alt || ''} onClick={close} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={cur.sizes?.hero?.url || cur.url!} alt={cur.alt || ''} />
            <figcaption>
              <span>{cur.alt}</span>
              {cur.credit && <small>{cur.credit}</small>}
              <span className="lbn" aria-live="polite">{(open ?? 0) + 1} / {list.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="ib lbx" onClick={close} aria-label={ui.close} autoFocus>
            <Icon n="x" s={22} />
          </button>
          {list.length > 1 && (
            <>
              <button type="button" className="ib lbp" onClick={(e) => { e.stopPropagation(); move(-1) }} aria-label={ui.prev}>
                <Icon n="left" s={22} />
              </button>
              <button type="button" className="ib lbnx" onClick={(e) => { e.stopPropagation(); move(1) }} aria-label={ui.next}>
                <Icon n="right" s={22} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}

/* ---------------------------------------------------------------- Rail */
/** Carrousel horizontal (classe `.rail`) avec boutons précédent / suivant, désactivés aux extrémités. */
export function Rail({ children, ui }: { children: React.ReactNode; ui: Omit<NavLabels, 'close'> }) {
  const box = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = box.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    addEventListener('resize', update)
    return () => removeEventListener('resize', update)
  }, [update])

  const scroll = (dir: number) => {
    const el = box.current
    if (!el) return
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <div className="railw">
      <div className="rnav">
        <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label={ui.prev}>
          <Icon n="left" />
        </button>
        <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label={ui.next}>
          <Icon n="right" />
        </button>
      </div>
      <div className="rail" ref={box} onScroll={update}>
        {children}
      </div>
    </div>
  )
}
