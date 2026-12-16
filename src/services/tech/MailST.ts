/**
 * MailST — Service Technique : envoi d'e-mails via l'adaptateur configuré dans Payload.
 * Sans adaptateur (développement), Payload écrit le message dans la console.
 * Production : ajouter @payloadcms/email-nodemailer ou @payloadcms/email-resend dans payload.config.ts.
 */
import { getPayloadClient } from '@/services/content/ContentSM'

export const MailST = {
  async send(to: string, subject: string, text: string) {
    const payload = await getPayloadClient()
    try {
      await payload.sendEmail({ to, subject, text })
    } catch (e) {
      payload.logger.error({ err: e, msg: `MailST: échec d'envoi à ${to}` })
    }
  },
}
