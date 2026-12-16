/** RequestSM — Service Métier : persistance des demandes (contact, réservation, partenariat). */
import { getPayloadClient } from '@/services/content/ContentSM'
import type { Request } from '@/payload-types'

export type NewRequest = Omit<Request, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'notes'>

export const RequestSM = {
  async create(data: NewRequest) {
    const payload = await getPayloadClient()
    // La collection est fermée à l'API publique : seule cette couche serveur peut écrire.
    return payload.create({ collection: 'requests', data: { ...data, status: 'new' }, overrideAccess: true })
  },
  async listingContact(id: number) {
    const payload = await getPayloadClient()
    const l = await payload.findByID({ collection: 'listings', id, depth: 0, overrideAccess: false })
    return { title: l.title, email: l.email ?? null }
  },
  async teamEmail() {
    const payload = await getPayloadClient()
    const s = await payload.findGlobal({ slug: 'settings', depth: 0 })
    return s.email ?? null
  },
}
