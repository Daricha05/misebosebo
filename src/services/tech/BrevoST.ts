/**
 * BrevoST — Service Technique : API Brevo v3 (https://developers.brevo.com).
 * Variables : BREVO_API_KEY, BREVO_SENDER_EMAIL (expéditeur vérifié dans Brevo), BREVO_LIST_ID (liste des abonnés).
 * BREVO_SANDBOX=1 : les e-mails sont validés par Brevo mais jamais envoyés (en-tête X-Sib-Sandbox: drop).
 */
const API = 'https://api.brevo.com/v3'

async function call<T>(path: string, body: unknown): Promise<T | null> {
  const key = process.env.BREVO_API_KEY
  if (!key) throw new Error('BREVO_API_KEY manquante')
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  })
  if (!res.ok) throw new Error(`Brevo ${path} : ${res.status} ${(await res.text()).slice(0, 300)}`)
  return res.status === 204 ? null : ((await res.json()) as T)
}

export const BrevoST = {
  /** E-mails transactionnels possibles (clé + expéditeur). */
  canSend: () => Boolean(process.env.BREVO_API_KEY && process.env.BREVO_SENDER_EMAIL),
  /** Ajout des contacts possible (clé + liste). */
  canSync: () => Boolean(process.env.BREVO_API_KEY && Number(process.env.BREVO_LIST_ID) > 0),
  sandbox: () => process.env.BREVO_SANDBOX === '1',

  async sendEmail(o: { to: string; subject: string; html: string; text: string; senderName: string }) {
    const r = await call<{ messageId: string }>('/smtp/email', {
      sender: { email: process.env.BREVO_SENDER_EMAIL, name: o.senderName },
      to: [{ email: o.to }],
      subject: o.subject,
      htmlContent: o.html,
      textContent: o.text,
      ...(BrevoST.sandbox() ? { headers: { 'X-Sib-Sandbox': 'drop' } } : {}),
    })
    return r?.messageId ?? null
  },

  /** Ajoute (ou met à jour) un contact dans la liste des abonnés. */
  async addContact(email: string) {
    await call('/contacts', { email, listIds: [Number(process.env.BREVO_LIST_ID)], updateEnabled: true })
  },
}
