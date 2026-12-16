'use client'
/**
 * Carte Mapbox (M3) : regroupement des points (clusters), filtres par type partagés entre la carte et la liste,
 * recherche dans la zone visible, liens « Voir la fiche » et « Itinéraire ».
 * Seules les fiches aux coordonnées vérifiées arrivent ici (filtrées côté serveur).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { GeoJSONSource, Map as MapboxMap, Popup } from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

export type MapPoint = {
  id: number
  lat: number
  lng: number
  title: string
  type: string
  href: string
  dir: string
  town?: string | null
  excerpt?: string | null
}
export type MapLabels = { results: string; viewDetails: string; directions: string; mapArea: string; mapAreaReset: string; mapEmpty: string }

const COLORS: Record<string, string> = { place: '#245B46', restaurant: '#B94E35', stay: '#171916', activity: '#d98a26', artisan: '#8a5a36' }
const SRC = 'fito'
type Bounds = [west: number, south: number, east: number, north: number]

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const inside = (p: MapPoint, [w, s, e, n]: Bounds) => p.lng >= w && p.lng <= e && p.lat >= s && p.lat <= n
/** Données GeoJSON de la source (les types `geojson` ne sont pas installés : forme minimale, convertie à l'appel). */
const toGeoJSON = (pts: MapPoint[]) => ({
  type: 'FeatureCollection',
  features: pts.map((p) => ({ type: 'Feature', id: p.id, properties: { id: p.id, type: p.type }, geometry: { type: 'Point', coordinates: [p.lng, p.lat] } })),
})

export function MapView({
  points,
  token,
  typeLabels,
  labels,
  note,
  list = false,
}: {
  points: MapPoint[]
  token?: string
  typeLabels: Record<string, string>
  labels: MapLabels
  note?: string | null
  /** Liste synchronisée + recherche dans la zone (page Carte). Le bloc « Carte » de la page d'accueil n'affiche que la carte. */
  list?: boolean
}) {
  const box = useRef<HTMLDivElement>(null)
  const listBox = useRef<HTMLUListElement>(null)
  const mapRef = useRef<MapboxMap | null>(null)
  const popupRef = useRef<Popup | null>(null)
  const openRef = useRef<(p: MapPoint) => void>(() => {})
  const hoverRef = useRef<number | null>(null)

  const types = Object.keys(typeLabels)
  const [on, setOn] = useState<string[]>(types)
  const [ready, setReady] = useState(false)
  const [moved, setMoved] = useState(false)
  const [area, setArea] = useState<Bounds | null>(null)
  const [hover, setHover] = useState<number | null>(null)

  const visible = useMemo(() => points.filter((p) => on.includes(p.type)), [points, on])
  const listed = useMemo(() => (area ? visible.filter((p) => inside(p, area)) : visible), [visible, area])
  const visibleRef = useRef(visible)
  visibleRef.current = visible
  const byId = useMemo(() => new Map(points.map((p) => [p.id, p])), [points])

  /* Filtres dans l'URL (?types=…) : une carte filtrée peut être partagée. */
  useEffect(() => {
    if (!list) return
    const q = new URLSearchParams(window.location.search).get('types')
    if (q) setOn(q.split(',').filter((t) => types.includes(t)))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list])
  const toggle = (t: string) => {
    const next = on.includes(t) ? on.filter((x) => x !== t) : [...on, t]
    setOn(next)
    if (!list) return
    const url = new URL(window.location.href)
    if (next.length === types.length) url.searchParams.delete('types')
    else url.searchParams.set('types', next.join(','))
    window.history.replaceState(window.history.state, '', url)
  }

  const popupHtml = useCallback(
    (p: MapPoint) =>
      `<b>${esc(p.title)}</b>` +
      `<small>${esc(typeLabels[p.type] ?? p.type)}${p.town ? ` · ${esc(p.town)}` : ''}</small>` +
      (p.excerpt ? `<span>${esc(p.excerpt)}</span>` : '') +
      `<span class="pl"><a href="${esc(p.href)}">${esc(labels.viewDetails)} →</a><a href="${esc(p.dir)}" target="_blank" rel="noreferrer">${esc(labels.directions)}</a></span>`,
    [typeLabels, labels],
  )

  /* Création de la carte. */
  useEffect(() => {
    if (!token || !box.current) return
    let cancelled = false
    ;(async () => {
      const mapboxgl = (await import('mapbox-gl')).default
      if (cancelled || !box.current) return
      mapboxgl.accessToken = token
      // Centre par défaut : Manakara (22°09′S, 48°00′E)
      const m = new mapboxgl.Map({ container: box.current, style: 'mapbox://styles/mapbox/outdoors-v12', center: [48.0, -22.15], zoom: 9 })
      mapRef.current = m
      m.addControl(new mapboxgl.NavigationControl(), 'top-right')

      openRef.current = (p) => {
        popupRef.current?.remove()
        popupRef.current = new mapboxgl.Popup({ offset: 14, maxWidth: '280px' }).setLngLat([p.lng, p.lat]).setHTML(popupHtml(p)).addTo(m)
      }

      m.on('load', () => {
        m.addSource(SRC, { type: 'geojson', data: toGeoJSON(visibleRef.current) as never, cluster: true, clusterRadius: 48, clusterMaxZoom: 14 })
        m.addLayer({
          id: 'clusters',
          type: 'circle',
          source: SRC,
          filter: ['has', 'point_count'],
          paint: {
            'circle-color': '#171916',
            'circle-radius': ['step', ['get', 'point_count'], 17, 10, 22, 30, 28],
            'circle-stroke-width': 3,
            'circle-stroke-color': '#FCFAF5',
          },
        })
        m.addLayer({
          id: 'cluster-count',
          type: 'symbol',
          source: SRC,
          filter: ['has', 'point_count'],
          layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['DIN Pro Medium', 'Arial Unicode MS Bold'], 'text-size': 13 },
          paint: { 'text-color': '#FCFAF5' },
        })
        m.addLayer({
          id: 'points',
          type: 'circle',
          source: SRC,
          filter: ['!', ['has', 'point_count']],
          paint: {
            'circle-color': ['match', ['get', 'type'], ...Object.entries(COLORS).flat(), '#245B46'] as never,
            'circle-radius': ['case', ['boolean', ['feature-state', 'hover'], false], 11, 8],
            'circle-stroke-width': 2.5,
            'circle-stroke-color': '#FCFAF5',
          },
        })

        m.on('click', 'clusters', (e) => {
          const clusterId = (e.features?.[0] as { properties?: { cluster_id?: number } } | undefined)?.properties?.cluster_id
          if (clusterId == null) return
          ;(m.getSource(SRC) as GeoJSONSource).getClusterExpansionZoom(clusterId, (err, zoom) => {
            if (!err && zoom != null) m.easeTo({ center: e.lngLat, zoom })
          })
        })
        m.on('click', 'points', (e) => {
          const p = byId.get(Number((e.features?.[0] as { properties?: { id?: number } } | undefined)?.properties?.id))
          if (!p) return
          openRef.current(p)
          setHover(p.id)
          const li = listBox.current?.querySelector<HTMLElement>(`[data-id="${p.id}"]`)
          if (li && listBox.current) listBox.current.scrollTo({ top: li.offsetTop - listBox.current.offsetTop - 8, behavior: 'smooth' })
        })
        for (const layer of ['clusters', 'points']) {
          m.on('mouseenter', layer, () => (m.getCanvas().style.cursor = 'pointer'))
          m.on('mouseleave', layer, () => (m.getCanvas().style.cursor = ''))
        }
        // Seuls les déplacements faits par le visiteur proposent « Rechercher dans cette zone ».
        m.on('moveend', (e) => {
          if ((e as { originalEvent?: Event }).originalEvent) setMoved(true)
        })

        if (visibleRef.current.length > 1) {
          const b = new mapboxgl.LngLatBounds()
          visibleRef.current.forEach((p) => b.extend([p.lng, p.lat]))
          m.fitBounds(b, { padding: 60, maxZoom: 13, duration: 0 })
        }
        setReady(true)
      })
    })()
    return () => {
      cancelled = true
      setReady(false)
      popupRef.current?.remove()
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [token, byId, popupHtml])

  /* Filtres → carte. */
  useEffect(() => {
    if (!ready) return
    ;(mapRef.current?.getSource(SRC) as GeoJSONSource | undefined)?.setData(toGeoJSON(visible) as never)
    popupRef.current?.remove()
  }, [visible, ready])

  /* Survol de la liste → point mis en avant sur la carte. */
  useEffect(() => {
    const m = mapRef.current
    if (!ready || !m) return
    if (hoverRef.current != null) m.setFeatureState({ source: SRC, id: hoverRef.current }, { hover: false })
    if (hover != null) m.setFeatureState({ source: SRC, id: hover }, { hover: true })
    hoverRef.current = hover
  }, [hover, ready])

  const focus = (p: MapPoint) => {
    const m = mapRef.current
    if (!m) return
    setHover(p.id)
    m.flyTo({ center: [p.lng, p.lat], zoom: Math.max(m.getZoom(), 15) })
    m.once('moveend', () => openRef.current(p))
  }
  const searchArea = () => {
    const b = mapRef.current?.getBounds()
    if (!b) return
    setArea([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()])
    setMoved(false)
  }

  return (
    <div>
      <div className="chips" style={{ marginBottom: 16 }}>
        {Object.entries(typeLabels).map(([k, l]) => (
          <button key={k} className={`chip${on.includes(k) ? ' on' : ''}`} aria-pressed={on.includes(k)} onClick={() => toggle(k)}>
            <i style={{ background: COLORS[k] }} />
            {l}
          </button>
        ))}
      </div>
      <div className={list ? 'mapgrid' : undefined}>
        <div className="mapwrap">
          <div className="mapbox" ref={box}>
            {!token && (
              <div className="fallback">
                <p>
                  Carte Mapbox : ajoutez <code>NEXT_PUBLIC_MAPBOX_TOKEN</code> dans <code>.env</code>.
                  <br />
                  {points.length} point(s) avec coordonnées vérifiées.
                </p>
              </div>
            )}
          </div>
          {list && ready && (moved || area) && (
            <div className="maparea">
              {moved && (
                <button type="button" className="btn" onClick={searchArea}>
                  {labels.mapArea}
                </button>
              )}
              {area && (
                <button type="button" className="btn ghost" onClick={() => setArea(null)}>
                  {labels.mapAreaReset}
                </button>
              )}
            </div>
          )}
        </div>
        {list && (
          <aside className="maplist">
            <p className="count" aria-live="polite">
              {labels.results.replace('{n}', String(listed.length))}
            </p>
            {listed.length ? (
              <ul ref={listBox}>
                {listed.map((p) => (
                  <li key={p.id} data-id={p.id} className={hover === p.id ? 'on' : undefined} onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}>
                    <button type="button" onClick={() => focus(p)} disabled={!ready}>
                      <i style={{ background: COLORS[p.type] }} />
                      <span>
                        <b>{p.title}</b>
                        <small>
                          {typeLabels[p.type] ?? p.type}
                          {p.town ? ` · ${p.town}` : ''}
                        </small>
                      </span>
                    </button>
                    <span className="ml-acts">
                      <a href={p.href}>{labels.viewDetails}</a>
                      <a href={p.dir} target="_blank" rel="noreferrer">
                        {labels.directions}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">{labels.mapEmpty}</p>
            )}
          </aside>
        )}
      </div>
      {note && <p className="note">{note}</p>}
    </div>
  )
}
