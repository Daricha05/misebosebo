'use client'
/**
 * Champ admin « position sur la carte » (listings.geo) : un clic sur la carte Mapbox renseigne lat / lng.
 * Aucune coordonnée n'est jamais pré-remplie : la carte est seulement centrée sur la région.
 */
import React, { useEffect, useRef } from 'react'
import { useField } from '@payloadcms/ui'
import type { UIFieldClientProps } from 'payload'
import 'mapbox-gl/dist/mapbox-gl.css'

// Centre de la région (Manakara) — sert uniquement à positionner la vue, jamais enregistré.
const CENTER: [number, number] = [48.0, -22.15]
const round = (n: number) => Math.round(n * 1e6) / 1e6

export function GeoPickerField({ path }: UIFieldClientProps) {
  const base = path.split('.').slice(0, -1).join('.')
  const lat = useField<number | null>({ path: `${base}.lat` })
  const lng = useField<number | null>({ path: `${base}.lng` })
  const box = useRef<HTMLDivElement>(null)
  const marker = useRef<{ setLngLat: (p: [number, number]) => unknown; remove: () => void } | null>(null)
  const map = useRef<unknown>(null)
  const set = useRef({ lat: lat.setValue, lng: lng.setValue })
  set.current = { lat: lat.setValue, lng: lng.setValue }
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  const hasPoint = typeof lat.value === 'number' && typeof lng.value === 'number'

  // Création de la carte (une fois)
  useEffect(() => {
    if (!token || !box.current) return
    let cancelled = false
    let instance: { remove: () => void } | null = null
    ;(async () => {
      const mapboxgl = (await import('mapbox-gl')).default
      if (cancelled || !box.current) return
      mapboxgl.accessToken = token
      const m = new mapboxgl.Map({ container: box.current, style: 'mapbox://styles/mapbox/outdoors-v12', center: CENTER, zoom: 8 })
      m.addControl(new mapboxgl.NavigationControl(), 'top-right')
      m.getCanvas().style.cursor = 'crosshair'
      m.on('click', (e) => {
        set.current.lat(round(e.lngLat.lat))
        set.current.lng(round(e.lngLat.lng))
      })
      instance = m
      map.current = { m, mapboxgl }
    })()
    return () => {
      cancelled = true
      instance?.remove()
      map.current = null
      marker.current = null
    }
  }, [token])

  // Marqueur synchronisé avec les valeurs du formulaire (saisie manuelle comprise)
  useEffect(() => {
    const ctx = map.current as { m: import('mapbox-gl').Map; mapboxgl: typeof import('mapbox-gl').default } | null
    if (!ctx) return
    if (!hasPoint) {
      marker.current?.remove()
      marker.current = null
      return
    }
    const p: [number, number] = [lng.value as number, lat.value as number]
    if (marker.current) marker.current.setLngLat(p)
    else {
      const mk = new ctx.mapboxgl.Marker({ color: '#B94E35', draggable: true }).setLngLat(p).addTo(ctx.m)
      mk.on('dragend', () => {
        const ll = mk.getLngLat()
        set.current.lat(round(ll.lat))
        set.current.lng(round(ll.lng))
      })
      marker.current = mk
      ctx.m.flyTo({ center: p, zoom: Math.max(ctx.m.getZoom(), 12) })
    }
  }, [hasPoint, lat.value, lng.value])

  return (
    <div style={{ marginBottom: 'var(--base)' }}>
      <p style={{ margin: '0 0 8px', fontWeight: 600 }}>Position sur la carte</p>
      {token ? (
        <>
          <div ref={box} style={{ height: 380, borderRadius: 4, overflow: 'hidden', border: '1px solid var(--theme-elevation-150)' }} />
          <p style={{ margin: '8px 0 0', fontSize: 13, color: 'var(--theme-elevation-600)' }}>
            Cliquez à l’emplacement exact (vérifié sur place ou avec l’établissement) ; le marqueur peut ensuite être déplacé.
            {hasPoint && (
              <>
                {' '}
                <button
                  type="button"
                  className="btn btn--style-secondary btn--size-small"
                  style={{ margin: '0 0 0 8px' }}
                  onClick={() => {
                    lat.setValue(null)
                    lng.setValue(null)
                  }}
                >
                  Effacer la position
                </button>
              </>
            )}
          </p>
        </>
      ) : (
        <p style={{ fontSize: 13, color: 'var(--theme-elevation-600)' }}>
          Carte indisponible : ajoutez <code>NEXT_PUBLIC_MAPBOX_TOKEN</code> dans <code>.env</code> puis relancez le serveur. Les coordonnées peuvent être saisies à la main ci-dessus.
        </p>
      )}
    </div>
  )
}
