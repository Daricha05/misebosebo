import React from 'react'
import Link from 'next/link'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import icons from './icons.json'
import type { Media as MediaDoc, Page } from '@/payload-types'
import { docPath } from '@/utilities/preview'

/* ------------------------------------------------------------ Icônes */
export const Icon = ({ n, s = 20 }: { n?: string | null; s?: number }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: (icons as Record<string, string>)[n || 'arrow'] || '' }}
  />
)

/** Logo : image choisie dans Réglages › Identité › Logo, sinon le soleil dessiné. */
export const Logo = ({ src }: { src?: string | null }) =>
  src ? (
    <img src={src} alt="" width={48} height={48} decoding="async" />
  ) : (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#B94E35" />
    <path d="M8 25a12 12 0 0 1 24 0Z" fill="#E69A3A" />
    <path d="M7 29h26M11 33h18" stroke="#FCFAF5" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)

/* ------------------------------------------------------------ Médias */
type MediaRef = number | MediaDoc | null | undefined
export const isMedia = (m: MediaRef): m is MediaDoc => typeof m === 'object' && m !== null
/** Adresse du logo choisi dans les réglages (null : soleil dessiné). */
export const logoSrc = (m: MediaRef) => (isMedia(m) ? m.sizes?.thumb?.url || m.url || null : null)

export const Media = ({
  m,
  size = 'card',
  className = 'media',
  priority,
  alt,
}: {
  m: MediaRef
  size?: 'thumb' | 'card' | 'hero'
  className?: string
  priority?: boolean
  /** Remplace le texte alternatif de la médiathèque (ex. nom du partenaire pour son logo). */
  alt?: string
}) => {
  if (!isMedia(m) || !m.url) return <div className={className} />
  const src = m.sizes?.[size]?.url || m.url
  const focal = m.focalX != null && m.focalY != null ? `${m.focalX}% ${m.focalY}%` : 'center'
  return (
    <div className={className}>
      <img
        className="img"
        src={src}
        alt={alt ?? m.alt ?? ''}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: focal }}
      />
    </div>
  )
}

/* ---------------------------------------------------------- Rich text */
export const RichText = ({ data, className = 'prose' }: { data?: unknown; className?: string }) =>
  data ? (
    <div className={className}>
      <LexicalRichText data={data as SerializedEditorState} />
    </div>
  ) : null

/* -------------------------------------------------------------- Liens */
export type LinkData = {
  type?: ('page' | 'route' | 'url') | null
  label?: string | null
  page?: (number | null) | Page
  route?: string | null
  url?: string | null
  style?: string | null
} | null | undefined

export const hrefOf = (l: LinkData, locale: string): string | null => {
  if (!l) return null
  if (l.type === 'url') return l.url || null
  if (l.type === 'route') return l.route === 'home' || !l.route ? `/${locale}` : `/${locale}/${l.route}`
  if (l.type === 'page' && l.page && typeof l.page === 'object') return docPath('pages', l.page.slug, locale)
  return null
}

export const Btn = ({
  link,
  locale,
  children,
  className,
}: {
  link: LinkData
  locale: string
  children?: React.ReactNode
  className?: string
}) => {
  const href = hrefOf(link, locale)
  if (!href) return null
  const cls = className ?? `btn ${link?.style && link.style !== 'primary' ? link.style : ''}`
  const external = /^https?:\/\//.test(href)
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {children ?? link?.label}
    </a>
  ) : (
    <Link className={cls} href={href}>
      {children ?? link?.label}
    </Link>
  )
}

export const formatDate = (d: string | null | undefined, locale: string) =>
  d ? new Intl.DateTimeFormat(locale === 'mg' ? 'fr' : locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d)) : ''
