'use client'
import React, { useEffect, useRef, useState } from 'react'
import { Icon } from './ui'

const R = 22
const C = 2 * Math.PI * R

/**
 * Bouton « retour en haut » : apparaît après un écran de défilement, anneau de progression de lecture.
 * Libellé (lecteurs d'écran + info-bulle) : ui-labels « backToTop ».
 */
export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false)
  const ring = useRef<SVGCircleElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      setShow(window.scrollY > window.innerHeight * 0.8)
      if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const top = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`totop${show ? ' on' : ''}`}
      onClick={top}
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <svg className="tring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r={R} className="ttrack" />
        <circle ref={ring} cx="26" cy="26" r={R} className="tbar" style={{ strokeDasharray: C, strokeDashoffset: C }} />
      </svg>
      <span className="tico">
        <Icon n="up" s={20} />
      </span>
    </button>
  )
}
