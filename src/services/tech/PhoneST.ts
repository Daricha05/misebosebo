/**
 * PhoneST — Service Technique : normalisation des numéros malgaches et liens d'appel / WhatsApp.
 * 034 12 345 67 → +261341234567
 */
export const PhoneST = {
  normalize(raw?: string | null): string | null {
    if (!raw) return null
    let d = raw.replace(/[^\d+]/g, '')
    if (d.startsWith('00')) d = '+' + d.slice(2)
    if (d.startsWith('0') && d.length === 10) d = '+261' + d.slice(1)
    if (/^\d{9}$/.test(d)) d = '+261' + d
    if (!d.startsWith('+')) d = '+' + d
    return /^\+\d{8,15}$/.test(d) ? d : null
  },
  tel(raw?: string | null) {
    const n = PhoneST.normalize(raw)
    return n ? `tel:${n}` : null
  },
  whatsapp(raw?: string | null, text?: string) {
    const n = PhoneST.normalize(raw)
    if (!n) return null
    return `https://wa.me/${n.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ''}`
  },
  display(raw?: string | null) {
    const n = PhoneST.normalize(raw)
    if (!n || !n.startsWith('+261') || n.length !== 13) return raw ?? ''
    const s = n.slice(4)
    return `+261 ${s.slice(0, 2)} ${s.slice(2, 4)} ${s.slice(4, 7)} ${s.slice(7)}`
  },
}

/** Lien d'itinéraire (Google Maps) — uniquement à partir de coordonnées vérifiées. */
export const directionsUrl = (lat?: number | null, lng?: number | null) =>
  lat != null && lng != null ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}` : null
