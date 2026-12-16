import React from 'react'
import Link from 'next/link'
import type { Media as MediaDoc } from '@/payload-types'
import { Media } from '@/components/ui'

/** Bandeau des pages générées (actualités, annuaire, fiches). */
export function PageHero({ image, title, text, crumb, locale }: { image?: number | MediaDoc | null; title: string; text?: string | null; crumb?: { href: string; label: string }; locale: string }) {
  return (
    <section className="ph" style={!image ? { minHeight: 380 } : undefined}>
      {image ? <Media m={image} size="hero" className="scene" priority /> : null}
      <div className="ct">
        <nav className="crumb" aria-label="Fil d’Ariane">
          <Link href={`/${locale}`}>Misebosebo</Link>
          {crumb && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={crumb.href}>{crumb.label}</Link>
            </>
          )}
        </nav>
        <h1 className="rise">{title}</h1>
        {text && <p className="rise">{text}</p>}
      </div>
    </section>
  )
}
