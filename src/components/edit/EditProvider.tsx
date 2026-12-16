'use client'
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { EditTarget } from '@/services/content/ContentSM'

type Status = { kind: 'idle' | 'saving' | 'saved' | 'error'; msg?: string }

type Ctx = {
  canEdit: boolean
  editing: boolean
  setEditing: (v: boolean) => void
  locale: string
  status: Status
  setStatus: (s: Status) => void
  target: (EditTarget & { label?: string }) | null
  setTarget: (t: (EditTarget & { label?: string }) | null) => void
}

const EditCtx = createContext<Ctx>({
  canEdit: false,
  editing: false,
  setEditing: () => {},
  locale: 'fr',
  status: { kind: 'idle' },
  setStatus: () => {},
  target: null,
  setTarget: () => {},
})

export const useEdit = () => useContext(EditCtx)

export function EditProvider({ canEdit, locale, children }: { canEdit: boolean; locale: string; children: React.ReactNode }) {
  const [editing, setEditingState] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [target, setTarget] = useState<Ctx['target']>(null)

  useEffect(() => {
    if (!canEdit) return
    try {
      setEditingState(localStorage.getItem('mb-edit') === '1')
    } catch {}
  }, [canEdit])

  useEffect(() => {
    document.documentElement.classList.toggle('editing', canEdit && editing)
  }, [canEdit, editing])

  const setEditing = useCallback((v: boolean) => {
    setEditingState(v)
    try {
      localStorage.setItem('mb-edit', v ? '1' : '0')
    } catch {}
  }, [])

  return (
    <EditCtx.Provider value={{ canEdit, editing: canEdit && editing, setEditing, locale, status, setStatus, target, setTarget }}>
      {children}
    </EditCtx.Provider>
  )
}

/** À placer dans une page : indique à la barre d'admin quel document est affiché. */
export function EditTargetMarker(props: EditTarget & { label?: string }) {
  const { setTarget } = useEdit()
  const key = JSON.stringify(props)
  useEffect(() => {
    setTarget(JSON.parse(key))
    return () => setTarget(null)
  }, [key, setTarget])
  return null
}
