/**
 * Test de la connexion Brevo en mode sandbox (aucun e-mail réellement envoyé, aucun contact créé).
 * Envoie l'e-mail de confirmation newsletter tel qu'il sera reçu, avec l'en-tête X-Sib-Sandbox: drop.
 *
 *   npx payload run src/scripts/test-brevo.ts adresse@exemple.com [fr|en|mg]
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { isLocale } from '@/i18n/locales'
import { NewsletterSA } from '@/services/newsletter/NewsletterSA'
import { BrevoST } from '@/services/tech/BrevoST'

const [to, rawLocale = 'fr'] = process.argv.slice(2)
if (!to || !isLocale(rawLocale)) {
  console.error('Usage : npx payload run src/scripts/test-brevo.ts adresse@exemple.com [fr|en|mg]')
  process.exit(1)
}
if (!BrevoST.canSend()) {
  console.error('BREVO_API_KEY et BREVO_SENDER_EMAIL sont nécessaires.')
  process.exit(1)
}
process.env.BREVO_SANDBOX = '1'
await getPayload({ config })
try {
  await NewsletterSA.sendConfirmation(to, rawLocale, 'https://example.com/newsletter?token=test-sandbox')
  console.log('✓ Brevo a accepté l’e-mail de confirmation (sandbox : rien n’a été envoyé).')
  console.log(BrevoST.canSync() ? `✓ Liste configurée : BREVO_LIST_ID=${process.env.BREVO_LIST_ID}` : '! BREVO_LIST_ID manquant : les abonnés confirmés ne seront pas ajoutés à Brevo.')
  process.exit(0)
} catch (e) {
  console.error('✗', e instanceof Error ? e.message : e)
  process.exit(2)
}
