'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import { useEdit } from './EditProvider'

const ROLE: Record<string, string> = { admin: 'Administrateur', editor: 'Éditeur', contributor: 'Contributeur' }

export function AdminBar({ name, role }: { name: string; role: string }) {
  const { editing, setEditing, status, target, locale } = useEdit()
  const router = useRouter()
  const adminHref = target?.global
    ? `/admin/globals/${target.global}?locale=${locale}`
    : target?.collection
      ? `/admin/collections/${target.collection}/${target.id}?locale=${locale}`
      : '/admin'

  const logout = async () => {
    await fetch('/api/users/logout', { method: 'POST', credentials: 'include' })
    router.refresh()
  }

  return (
    <div className="adminbar" role="toolbar" aria-label="Barre d'administration">
      <span>
        {name} · {ROLE[role] ?? role}
      </span>
      <button className={editing ? 'on' : ''} aria-pressed={editing} onClick={() => setEditing(!editing)}>
        ✎ {editing ? 'Édition activée' : 'Modifier sur le site'}
      </button>
      <a href={adminHref} target="_blank" rel="noreferrer">
        {target ? `Ouvrir « ${target.label ?? 'ce contenu'} » dans l’admin` : 'Administration'}
      </a>
      <button onClick={logout}>Déconnexion</button>
      {status.kind !== 'idle' && (
        <span className="st" role="status">
          {status.kind === 'saving' ? 'Enregistrement…' : status.msg}
        </span>
      )}
    </div>
  )
}
