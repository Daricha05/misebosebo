/**
 * Envoie à Brevo les abonnés confirmés qui n'y sont pas encore (ex. Brevo indisponible au moment de la confirmation,
 * ou clé ajoutée après les premières inscriptions).
 *
 *   npx payload run src/scripts/sync-newsletter.ts
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { BrevoST } from '@/services/tech/BrevoST'
import { NewsletterSA } from '@/services/newsletter/NewsletterSA'

await getPayload({ config })
if (!BrevoST.canSync()) {
  console.error('BREVO_API_KEY et BREVO_LIST_ID sont nécessaires.')
  process.exit(1)
}
const r = await NewsletterSA.sync()
console.log(`${r.done} / ${r.total} abonné(s) ajouté(s) à Brevo.`)
process.exit(r.done === r.total ? 0 : 2)
