'use client'
/**
 * Mode hors ligne léger (M3) — voir public/sw.js.
 * - OfflineSupport : enregistre le service worker pour les visiteurs ; le retire et vide les copies pour un
 *   utilisateur connecté (pages avec outils d'édition, brouillons : rien de tout cela ne doit rester sur l'appareil).
 *   En développement, il n'est actif qu'avec NEXT_PUBLIC_OFFLINE_DEV=1 (sinon les copies gênent le rechargement à chaud).
 * - OfflineList : fiches consultées disponibles sans réseau (lues dans le cache du navigateur).
 */
import React, { useEffect, useState } from 'react'

const ENABLED = process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_OFFLINE_DEV === '1'

async function unregister() {
  const regs = await navigator.serviceWorker.getRegistrations()
  await Promise.all(regs.map((r) => r.unregister()))
  const keys = await caches.keys()
  await Promise.all(keys.filter((k) => k.startsWith('fito-')).map((k) => caches.delete(k)))
}

export function OfflineSupport({ visitor, locale, labels }: { visitor: boolean; locale: string; labels: { offline: string; offlineLink: string } }) {
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    if (ENABLED && visitor) navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).catch(() => {})
    else unregister().catch(() => {})
  }, [visitor])

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)
    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  if (!offline || !labels.offline) return null
  return (
    <div className="offbar" role="status">
      <span>{labels.offline}</span>
      <a href={`/${locale}/offline`}>{labels.offlineLink}</a>
    </div>
  )
}

type Saved = { href: string; title: string }

export function OfflineList({ locale, emptyText }: { locale: string; emptyText: string }) {
  const [saved, setSaved] = useState<Saved[] | null>(null)

  useEffect(() => {
    ;(async () => {
      if (!('caches' in window)) return setSaved([])
      const names = (await caches.keys()).filter((k) => k.startsWith('fito-pages-'))
      const out: Saved[] = []
      for (const name of names) {
        const cache = await caches.open(name)
        for (const req of [...(await cache.keys())].reverse()) {
          const path = new URL(req.url).pathname
          if (!path.startsWith(`/${locale}/listing/`)) continue
          const html = (await (await cache.match(req))?.text()) ?? ''
          // Titre de la page sans le nom du site (gabarit « %s — Site »)
          const title = (html.match(/<title>([^<]*)<\/title>/)?.[1] ?? path).split(' — ')[0]
          out.push({ href: path, title: decode(title) })
        }
      }
      setSaved(out)
    })().catch(() => setSaved([]))
  }, [locale])

  if (saved === null) return null
  if (!saved.length) return <p className="lead">{emptyText}</p>
  return (
    <ul className="offlist">
      {saved.map((s) => (
        <li key={s.href}>
          <a href={s.href}>{s.title}</a>
        </li>
      ))}
    </ul>
  )
}

const decode = (s: string) => {
  const t = document.createElement('textarea')
  t.innerHTML = s
  return t.value
}
