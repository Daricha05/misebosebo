'use client'
/** Bouton « Créer la fiche » (barre latérale d'une proposition acceptée). */
import React, { useState } from 'react'
import { Button, useDocumentInfo, useFormFields, useFormModified } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'

export function CreateListingButton() {
  const { id } = useDocumentInfo()
  const status = useFormFields(([f]) => f.status?.value) as string | undefined
  const listing = useFormFields(([f]) => f.listing?.value) as number | { id: number } | null | undefined
  const modified = useFormModified()
  const router = useRouter()
  const [state, setState] = useState<{ busy: boolean; error?: string }>({ busy: false })
  const listingId = typeof listing === 'object' && listing ? listing.id : listing

  if (!id) return null
  if (listingId) {
    return (
      <div style={{ marginBottom: 'var(--base)' }}>
        <Button el="link" buttonStyle="secondary" size="small" url={`/admin/collections/listings/${listingId}`}>
          Ouvrir la fiche créée
        </Button>
      </div>
    )
  }

  const disabled = status !== 'accepted' || modified || state.busy
  const create = async () => {
    setState({ busy: true })
    const r = await fetch(`/api/submissions/${id}/create-listing`, { method: 'POST', credentials: 'include' })
    const body = (await r.json().catch(() => ({}))) as { ok?: boolean; id?: number; error?: string }
    if (body.ok && body.id) router.push(`/admin/collections/listings/${body.id}`)
    else setState({ busy: false, error: body.error || 'Erreur' })
  }

  return (
    <div style={{ marginBottom: 'var(--base)' }}>
      <Button buttonStyle="primary" size="small" onClick={create} disabled={disabled}>
        {state.busy ? 'Création…' : 'Créer la fiche'}
      </Button>
      <p style={{ fontSize: 12, margin: '6px 0 0', color: 'var(--theme-elevation-600)' }}>
        {status !== 'accepted'
          ? 'Disponible quand la proposition est « Acceptée » et enregistrée.'
          : modified
            ? 'Enregistrez d’abord la proposition.'
            : 'Crée une fiche brouillon (non démo) avec les textes et photos reçus.'}
      </p>
      {state.error && <p style={{ fontSize: 12, color: 'var(--theme-error-500)' }}>{state.error}</p>}
    </div>
  )
}
