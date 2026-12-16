'use client'
/** Formulaire public « Proposer mon établissement » : la validation fait foi côté serveur (SubmissionSA). */
import React, { useState } from 'react'
import { submitListing } from '@/app/(frontend)/actions'
import { SUBMISSION_LIMITS } from '@/services/submissions/limits'
import { Icon } from './ui'

type Field = 'type' | 'name' | 'town' | 'address' | 'description' | 'contactName' | 'email' | 'phone' | 'whatsapp' | 'website' | 'photos' | 'rightsDeclared'

const ACCEPT = SUBMISSION_LIMITS.types.join(',')

export function SubmissionForm({
  locale,
  ui,
  types,
  rightsText,
  successMessage,
}: {
  locale: string
  ui: Record<string, string>
  types: { value: string; label: string }[]
  rightsText: string
  successMessage: string
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok'>('idle')
  const [errors, setErrors] = useState<Field[]>([])
  const bad = (f: Field) => errors.includes(f)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const files = data.getAll('photos').filter((f): f is File => f instanceof File && f.size > 0)
    // Contrôle immédiat (le serveur revérifie)
    if (files.length > SUBMISSION_LIMITS.photos || files.some((f) => f.size > SUBMISSION_LIMITS.photoBytes)) {
      setErrors(['photos'])
      return
    }
    setState('sending')
    try {
      const r = await submitListing(data)
      if (r.ok) setState('ok')
      else {
        setErrors(r.errors)
        setState('idle')
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      }
    } catch {
      // Ex. corps trop volumineux : on signale les photos
      setErrors(['photos'])
      setState('idle')
    }
  }

  if (state === 'ok') {
    return (
      <p className="ok" role="status">
        <Icon n="check" s={18} /> {successMessage}
      </p>
    )
  }

  const input = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label>
      {label}
      {props.required ? ' *' : ''}
      <input name={name} aria-invalid={bad(name) || undefined} {...props} />
    </label>
  )

  return (
    <form className="form" onSubmit={onSubmit} noValidate encType="multipart/form-data">
      <input className="hp" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="locale" value={locale} />
      <label>
        {ui.formType} *
        <select name="type" required defaultValue="" aria-invalid={bad('type') || undefined}>
          <option value="" disabled>
            —
          </option>
          {types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      {input('name', ui.formBizName, { required: true, maxLength: 120 })}
      <div className="frow">
        {input('town', ui.formTown, { maxLength: 80 })}
        {input('address', ui.formAddress, { maxLength: 200 })}
      </div>
      <label>
        {ui.formDescription} *
        <textarea name="description" required minLength={20} maxLength={4000} aria-invalid={bad('description') || undefined} />
      </label>
      <div className="frow">
        {input('contactName', ui.formName, { required: true, autoComplete: 'name', maxLength: 120 })}
        {input('email', ui.formEmail, { required: true, type: 'email', autoComplete: 'email', maxLength: 200 })}
      </div>
      <div className="frow">
        {input('phone', ui.formPhone, { type: 'tel', autoComplete: 'tel', maxLength: 40 })}
        {input('whatsapp', ui.whatsapp, { type: 'tel', maxLength: 40 })}
      </div>
      {input('website', ui.formWebsite, { type: 'url', inputMode: 'url', maxLength: 200 })}
      {input('photos', ui.formPhotos, { type: 'file', accept: ACCEPT, multiple: true })}
      <label className="chkl">
        <input type="checkbox" name="rightsDeclared" aria-invalid={bad('rightsDeclared') || undefined} />
        <span>{rightsText}</span>
      </label>
      <p className="note" style={{ margin: 0 }}>{ui.formRequired}</p>
      {errors.length > 0 && (
        <p className="err" role="alert">
          {ui.formError}
        </p>
      )}
      <button className="btn" type="submit" disabled={state === 'sending'}>
        {ui.formSend} <Icon n="arrow" s={18} />
      </button>
    </form>
  )
}
