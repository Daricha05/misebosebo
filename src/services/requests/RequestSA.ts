/**
 * RequestSA — Service Applicatif : validation et traitement des formulaires publics.
 * Enregistre la demande (RequestSM) puis prévient l'équipe et, si renseigné, l'établissement (MailST).
 */
import { RequestSM } from './RequestSM'
import { MailST } from '@/services/tech/MailST'

export type RequestInput = {
  kind: 'contact' | 'booking' | 'partner'
  listingId?: number | null
  name: string
  email: string
  phone?: string
  dates?: string
  guests?: number | null
  message: string
  locale: string
  website?: string // pot de miel anti-spam : doit rester vide
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const RequestSA = {
  validate(i: RequestInput): string[] {
    const errors: string[] = []
    if (!['contact', 'booking', 'partner'].includes(i.kind)) errors.push('kind')
    if (!i.name?.trim() || i.name.length > 120) errors.push('name')
    if (!EMAIL_RE.test(i.email || '')) errors.push('email')
    if (!i.message?.trim() || i.message.length > 5000) errors.push('message')
    return errors
  },

  async submit(i: RequestInput) {
    if (i.website) return { ok: true as const } // robot : on ignore silencieusement
    const errors = RequestSA.validate(i)
    if (errors.length) return { ok: false as const, errors }

    await RequestSM.create({
      kind: i.kind,
      listing: i.listingId ?? null,
      name: i.name.trim(),
      email: i.email.trim(),
      phone: i.phone?.trim() || null,
      dates: i.dates?.trim() || null,
      guests: i.guests ?? null,
      message: i.message.trim(),
      locale: i.locale,
    })

    const summary = `${i.kind.toUpperCase()} — ${i.name} <${i.email}>\n${i.dates ? `Dates : ${i.dates}\n` : ''}${i.message}`
    const team = await RequestSM.teamEmail()
    if (team) await MailST.send(team, `[Misebosebo] Nouvelle demande (${i.kind})`, summary)
    if (i.listingId) {
      const l = await RequestSM.listingContact(i.listingId)
      if (l.email) await MailST.send(l.email, `[Misebosebo] Demande pour ${l.title}`, summary)
    }
    return { ok: true as const }
  },
}
