'use client'
import React, { useEffect, useState } from 'react'

type Units = { days: string; hours: string; minutes: string; seconds: string }

const DAY = 864e5
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Compte à rebours jusqu'au début d'un événement (dates de la collection `events`).
 * Pendant l'événement : message « en cours » ; après la date de fin (journée incluse) : rien.
 * Le calcul ne se fait qu'après le montage (pas d'écart d'hydratation) ; avant, des tirets s'affichent.
 */
export function Countdown({
  start,
  end,
  title,
  live,
  units,
}: {
  start: string
  end?: string | null
  title: React.ReactNode
  live: React.ReactNode
  units: Units
}) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const s = Date.parse(start)
  const e = (end ? Date.parse(end) : s) + DAY
  if (Number.isNaN(s) || (now !== null && now >= e)) return null
  if (now !== null && now >= s) {
    return (
      <div className="cd live">
        <p className="cdt">{live}</p>
      </div>
    )
  }
  const left = now === null ? null : s - now
  const parts: [number | null, string][] = [
    [left === null ? null : Math.floor(left / DAY), units.days],
    [left === null ? null : Math.floor(left / 36e5) % 24, units.hours],
    [left === null ? null : Math.floor(left / 6e4) % 60, units.minutes],
    [left === null ? null : Math.floor(left / 1e3) % 60, units.seconds],
  ]
  return (
    <div className="cd" role="timer">
      <p className="cdt">{title}</p>
      <ul className="cdg">
        {parts.map(([v, u]) => (
          <li key={u}>
            <b>{v === null ? '--' : pad(v)}</b>
            <span>{u}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
