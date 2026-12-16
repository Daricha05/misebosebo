/**
 * Lien YouTube / Vimeo → adresse du lecteur intégré. YouTube passe par youtube-nocookie.com (pas de cookie de suivi
 * avant la lecture). Renvoie null si le lien n'est pas reconnu : le bloc affiche alors son texte d'attente.
 */
export type VideoEmbed = { provider: 'youtube' | 'vimeo'; id: string; src: string; thumbnail: string | null }

export function parseVideoUrl(raw: string | null | undefined): VideoEmbed | null {
  if (!raw) return null
  let u: URL
  try {
    u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`)
  } catch {
    return null
  }
  const host = u.hostname.replace(/^(www|m)\./, '')

  if (host === 'youtu.be' || host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
    const id =
      host === 'youtu.be'
        ? u.pathname.slice(1)
        : u.searchParams.get('v') || u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/)?.[1]
    if (!id || !/^[\w-]{11}$/.test(id)) return null
    const start = Number.parseInt(u.searchParams.get('t') || u.searchParams.get('start') || '', 10)
    const params = new URLSearchParams({ autoplay: '1', rel: '0', ...(start > 0 ? { start: String(start) } : {}) })
    return { provider: 'youtube', id, src: `https://www.youtube-nocookie.com/embed/${id}?${params}`, thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` }
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    // vimeo.com/123456789, vimeo.com/123456789/abcdef (vidéo non répertoriée), player.vimeo.com/video/123456789?h=abcdef
    const m = u.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([\w]+))?/)
    if (!m) return null
    const hash = m[2] || u.searchParams.get('h')
    const params = new URLSearchParams({ autoplay: '1', dnt: '1', ...(hash ? { h: hash } : {}) })
    return { provider: 'vimeo', id: m[1], src: `https://player.vimeo.com/video/${m[1]}?${params}`, thumbnail: null }
  }
  return null
}
