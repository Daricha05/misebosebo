/**
 * NewsletterSA — Service Applicatif : inscription avec double opt-in.
 * 1. subscribe : adresse enregistrée « en attente », e-mail de confirmation (Brevo, sinon adaptateur e-mail Payload).
 * 2. confirm : le lien mène à une page avec un bouton (les antivirus de messagerie ouvrent les liens, pas les formulaires) ;
 *    l'abonné devient « confirmé » et seulement alors est ajouté à la liste Brevo.
 * Réponses identiques que l'adresse soit connue ou non : impossible de savoir qui est inscrit.
 */
import { createHash, randomBytes } from 'crypto'
import { isLocale, type Locale } from '@/i18n/locales'
import { ContentSM } from '@/services/content/ContentSM'
import { BrevoST } from '@/services/tech/BrevoST'
import { MailST } from '@/services/tech/MailST'
import { absoluteUrl } from '@/utilities/seo'
import { NewsletterSM } from './NewsletterSM'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TOKEN_TTL = 48 * 3600 * 1000
/** Pas de nouvel e-mail de confirmation à la même adresse avant ce délai (anti-abus). */
const RESEND_DELAY = 10 * 60 * 1000

const hash = (token: string) => createHash('sha256').update(token).digest('hex')
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export const NewsletterSA = {
  async subscribe(form: FormData): Promise<{ ok: true } | { ok: false; error: 'email' }> {
    if (String(form.get('hp') ?? '').trim()) return { ok: true } // robot : ignoré silencieusement
    const email = String(form.get('email') ?? '').trim().toLowerCase()
    if (!EMAIL_RE.test(email) || email.length > 200) return { ok: false, error: 'email' }
    const rawLocale = String(form.get('locale') ?? '')
    const locale: Locale = isLocale(rawLocale) ? rawLocale : 'fr'
    const source = String(form.get('source') ?? '').slice(0, 200) || null

    const existing = await NewsletterSM.byEmail(email)
    if (existing?.status === 'confirmed') return { ok: true }
    if (existing?.requestedAt && Date.now() - new Date(existing.requestedAt).getTime() < RESEND_DELAY) return { ok: true }

    const token = randomBytes(32).toString('base64url')
    const data = {
      status: 'pending' as const,
      locale,
      source,
      tokenHash: hash(token),
      tokenExpires: new Date(Date.now() + TOKEN_TTL).toISOString(),
      requestedAt: new Date().toISOString(),
    }
    if (existing) await NewsletterSM.update(existing.id, data)
    else await NewsletterSM.create({ email, ...data })

    await NewsletterSA.sendConfirmation(email, locale, absoluteUrl(`/${locale}/newsletter?token=${token}`))
    return { ok: true }
  },

  /** E-mail de confirmation, entièrement rédigé dans le back-office (Libellés de l'interface). */
  async sendConfirmation(to: string, locale: Locale, url: string) {
    const { settings, ui } = await ContentSM.globals(locale)
    const site = settings.siteName || 'MISEBOSEBO'
    const subject = ui.newsletterEmailSubject || site
    const intro = ui.newsletterEmailText ?? ''
    const ignore = ui.newsletterEmailIgnore ?? ''
    const button = ui.newsletterEmailButton ?? ''
    const text = `${intro}\n\n${url}\n\n${ignore}\n\n— ${site}`
    const html = `<!DOCTYPE html><html lang="${locale}"><body style="margin:0;padding:24px;background:#F4EFE6;font-family:Arial,sans-serif;color:#171916">
<div style="max-width:520px;margin:0 auto;background:#FCFAF5;border-radius:8px;padding:32px">
<p style="font-size:13px;letter-spacing:.12em;font-weight:700;margin:0 0 20px">${esc(site)}</p>
<p style="font-size:16px;line-height:1.55;margin:0 0 24px">${esc(intro)}</p>
<p style="margin:0 0 24px"><a href="${esc(url)}" style="display:inline-block;background:#B94E35;color:#fff;text-decoration:none;font-weight:700;padding:14px 24px;border-radius:999px">${esc(button)}</a></p>
<p style="font-size:13px;line-height:1.5;color:#5d5f58;margin:0">${esc(ignore)}</p>
</div></body></html>`
    if (BrevoST.canSend()) await BrevoST.sendEmail({ to, subject, html, text, senderName: site })
    else await MailST.send(to, subject, text) // développement : message écrit dans la console
  },

  async confirm(token: string): Promise<'ok' | 'invalid'> {
    if (!/^[\w-]{20,100}$/.test(token)) return 'invalid'
    const sub = await NewsletterSM.byTokenHash(hash(token))
    if (!sub || !sub.tokenExpires || new Date(sub.tokenExpires).getTime() < Date.now()) return 'invalid'
    await NewsletterSM.update(sub.id, { status: 'confirmed', confirmedAt: new Date().toISOString(), tokenHash: null, tokenExpires: null })
    await NewsletterSA.syncToBrevo(sub.id, sub.email)
    return 'ok'
  },

  /** Ajout à la liste Brevo ; en cas d'échec l'abonné reste confirmé (« Ajouté à Brevo » décoché) et sera repris par sync(). */
  async syncToBrevo(id: number, email: string) {
    if (!BrevoST.canSync()) return false
    try {
      await BrevoST.addContact(email)
      await NewsletterSM.update(id, { brevoSynced: true })
      return true
    } catch (e) {
      console.error('[newsletter] Brevo :', e instanceof Error ? e.message : e)
      return false
    }
  },

  /** Reprise des abonnés confirmés pas encore envoyés à Brevo (script src/scripts/sync-newsletter.ts). */
  async sync() {
    const subs = await NewsletterSM.unsynced()
    let done = 0
    for (const s of subs) if (await NewsletterSA.syncToBrevo(s.id, s.email)) done++
    return { total: subs.length, done }
  },
}
