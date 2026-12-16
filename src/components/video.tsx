'use client'
/**
 * Lecteur vidéo « au clic » : seule l'image d'aperçu est chargée avec la page ; le lecteur YouTube / Vimeo
 * (ou le fichier) n'est téléchargé que si le visiteur lance la lecture — important sur réseau mobile.
 */
import React, { useState } from 'react'

export function VideoPlayer({
  embedSrc,
  fileSrc,
  fileType,
  poster,
  title,
  playLabel,
}: {
  embedSrc?: string | null
  fileSrc?: string | null
  fileType?: string | null
  poster?: string | null
  title: string
  playLabel: string
}) {
  const [playing, setPlaying] = useState(false)

  if (playing && embedSrc) {
    return (
      <div className="vframe">
        <iframe src={embedSrc} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    )
  }
  if (playing && fileSrc) {
    return (
      <div className="vframe">
        <video controls autoPlay playsInline poster={poster ?? undefined} preload="auto">
          <source src={fileSrc} type={fileType ?? undefined} />
        </video>
      </div>
    )
  }
  return (
    <button type="button" className="vframe vposter" onClick={() => setPlaying(true)} aria-label={`${playLabel} : ${title}`}>
      {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
      <span className="vplay" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="30" height="30">
          <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
        </svg>
      </span>
    </button>
  )
}
