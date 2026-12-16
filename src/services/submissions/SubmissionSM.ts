/** SubmissionSM — Service Métier : persistance des propositions d'établissements et de leurs photos. */
import type { Submission, User } from '@/payload-types'
import { getPayloadClient } from '@/services/content/ContentSM'

export type NewSubmission = Omit<Submission, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'notes' | 'listing'>
export type UploadedFile = { data: Buffer; mimetype: string; name: string; size: number }

export const SubmissionSM = {
  /** Photo du proposant : droits NON vérifiés (`consent: false`) tant que l'équipe ne l'a pas contrôlée. */
  async createPhoto(file: UploadedFile, alt: string) {
    const payload = await getPayloadClient()
    return payload.create({
      collection: 'media',
      data: { alt, credit: 'Photo transmise par l’établissement', consent: false },
      file,
      overrideAccess: true,
    })
  },

  async create(data: NewSubmission) {
    const payload = await getPayloadClient()
    // La collection est fermée à l'API publique : seule cette couche serveur peut écrire.
    return payload.create({ collection: 'submissions', data: { ...data, status: 'new' }, overrideAccess: true })
  },

  async get(id: number, user: User) {
    const payload = await getPayloadClient()
    return payload.findByID({ collection: 'submissions', id, depth: 0, overrideAccess: false, user })
  },

  async linkListing(id: number, listingId: number, user: User) {
    const payload = await getPayloadClient()
    return payload.update({ collection: 'submissions', id, data: { listing: listingId }, overrideAccess: false, user })
  },

  async teamEmail() {
    const payload = await getPayloadClient()
    const s = await payload.findGlobal({ slug: 'settings', depth: 0 })
    return s.email ?? null
  },
}
