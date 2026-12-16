/** NewsletterSM — Service Métier : persistance des abonnés (collection fermée à l'API publique). */
import type { Subscriber } from '@/payload-types'
import { getPayloadClient } from '@/services/content/ContentSM'

type Data = Partial<Omit<Subscriber, 'id' | 'createdAt' | 'updatedAt'>>

export const NewsletterSM = {
  async byEmail(email: string) {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true })
    return r.docs[0] ?? null
  },

  async byTokenHash(hash: string) {
    const payload = await getPayloadClient()
    const r = await payload.find({ collection: 'subscribers', where: { tokenHash: { equals: hash } }, limit: 1, depth: 0, overrideAccess: true })
    return r.docs[0] ?? null
  },

  async create(data: Data & Pick<Subscriber, 'email' | 'status'>) {
    const payload = await getPayloadClient()
    return payload.create({ collection: 'subscribers', data, overrideAccess: true })
  },

  async update(id: number, data: Data) {
    const payload = await getPayloadClient()
    return payload.update({ collection: 'subscribers', id, data, overrideAccess: true })
  },

  async unsynced() {
    const payload = await getPayloadClient()
    const r = await payload.find({
      collection: 'subscribers',
      where: { and: [{ status: { equals: 'confirmed' } }, { brevoSynced: { not_equals: true } }] },
      pagination: false,
      depth: 0,
      overrideAccess: true,
    })
    return r.docs
  },
}
