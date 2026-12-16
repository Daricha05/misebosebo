'use client'
import React, { useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useEdit } from './EditProvider'
import { saveInline } from '@/app/(frontend)/actions'
import type { EditTarget } from '@/services/content/ContentSM'

type Props = {
  value?: string | null
  path: string
  target: EditTarget
  as?: keyof React.JSX.IntrinsicElements
  className?: string
  multiline?: boolean
  style?: React.CSSProperties
}

/**
 * Texte modifiable directement sur le site.
 * Hors mode édition : rend simplement la balise. En mode édition : contentEditable,
 * sauvegarde à la sortie du champ (ou Ctrl/⌘+Entrée) via la server action `saveInline`.
 */
export function Editable({ value, path, target, as = 'span', className, multiline, style }: Props) {
  const { editing, locale, setStatus } = useEdit()
  const ref = useRef<HTMLElement>(null)
  const router = useRouter()
  const Tag = as as React.ElementType

  if (!editing) {
    if (!value) return null
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    )
  }

  const save = async () => {
    const el = ref.current
    if (!el) return
    const next = (multiline ? el.innerText : el.textContent || '').trim()
    if (next === (value || '').trim()) return
    el.classList.add('saving')
    setStatus({ kind: 'saving' })
    const r = await saveInline({ target, path, value: next, locale })
    el.classList.remove('saving')
    if (r.ok) {
      setStatus({ kind: 'saved', msg: r.published ? 'Publié' : 'Brouillon enregistré' })
      router.refresh()
    } else {
      setStatus({ kind: 'error', msg: r.error })
      el.textContent = value || ''
    }
  }

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      data-editable={path}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={multiline || undefined}
      onBlur={save}
      onClick={(e: React.MouseEvent) => e.preventDefault()}
      onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
        if (e.key === 'Enter' && (!multiline || e.metaKey || e.ctrlKey)) {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).blur()
        }
        if (e.key === 'Escape') {
          ;(e.currentTarget as HTMLElement).textContent = value || ''
          ;(e.currentTarget as HTMLElement).blur()
        }
      }}
    >
      {value || ''}
    </Tag>
  )
}

/** Cadre de bloc : en mode édition, affiche le type de bloc et un lien vers le bon document dans l'admin. */
export function BlockFrame({ label, href, children }: { label: string; href: string; children: React.ReactNode }) {
  return (
    <div className="blk">
      <a className="blk-tab" href={href} target="_blank" rel="noreferrer">
        ✎ {label}
      </a>
      {children}
    </div>
  )
}
