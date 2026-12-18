'use client'
/** Formulaire du bloc « Newsletter » : la validation fait foi côté serveur (NewsletterSA). */
import React, { useId, useState } from 'react'
import { subscribeNewsletter } from '@/app/(frontend)/actions'
import { Icon } from './ui'

export function NewsletterForm({
  locale,
  labels,
  compact,
}: {
  locale: string
  labels: { email: string; submit: string; sent: string; error: string }
  /** Encart étroit : bouton rond (flèche) dans le champ, libellé lu par les lecteurs d’écran. */
  compact?: boolean
}) {
  const id = useId()
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    data.set('source', window.location.pathname)
    setState('sending')
    try {
      const r = await subscribeNewsletter(data)
      setState(r.ok ? 'ok' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'ok') {
    return (
      <p className="ok" role="status">
        <Icon n="check" s={18} /> {labels.sent}
      </p>
    )
  }
  return (
    <form className={`nlform${compact ? ' compact' : ''}`} onSubmit={onSubmit} noValidate>
      <input className="hp" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="locale" value={locale} />
      <label className="sr" htmlFor={`${id}-email`}>
        {labels.email}
      </label>
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder={labels.email}
        aria-invalid={state === 'error' || undefined}
        aria-describedby={state === 'error' ? `${id}-error` : undefined}
      />
      <button className="btn" type="submit" disabled={state === 'sending'} aria-label={compact ? labels.submit : undefined}>
        {compact ? <Icon n="arrow" s={18} /> : labels.submit}
      </button>
      {state === 'error' && (
        <p className="err" id={`${id}-error`} role="alert">
          {labels.error}
        </p>
      )}
    </form>
  )
}
