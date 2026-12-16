/**
 * SubmissionSA — Service Applicatif « Proposer mon établissement ».
 * - submit : validation du formulaire public, enregistrement des photos (droits non vérifiés) et de la proposition.
 * - createListing : transforme une proposition acceptée en fiche brouillon (isDemo: false), réservé aux éditeurs.
 */
import { isEditorUser } from '@/access/roles'
import { isListingType, type ListingType } from '@/i18n/listingTypes'
import { isLocale } from '@/i18n/locales'
import type { User } from '@/payload-types'
import { ListingSM } from '@/services/listings/ListingSM'
import { MailST } from '@/services/tech/MailST'
import { PhoneST } from '@/services/tech/PhoneST'
import { paragraphs, summarize } from '@/utilities/lexical'
import { SubmissionSM, type UploadedFile } from './SubmissionSM'
import { SUBMISSION_LIMITS } from './limits'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type SubmissionField =
  | 'type' | 'name' | 'town' | 'address' | 'description' | 'contactName' | 'email' | 'phone' | 'whatsapp' | 'website' | 'photos' | 'rightsDeclared'

const str = (f: FormData, k: string, max: number) => String(f.get(k) ?? '').trim().slice(0, max + 1)

export const SubmissionSA = {
  async submit(form: FormData): Promise<{ ok: true } | { ok: false; errors: SubmissionField[] }> {
    if (str(form, 'hp', 200)) return { ok: true } // robot (pot de miel rempli) : on ignore silencieusement

    const i = {
      type: str(form, 'type', 20),
      name: str(form, 'name', 120),
      town: str(form, 'town', 80),
      address: str(form, 'address', 200),
      description: str(form, 'description', 4000),
      contactName: str(form, 'contactName', 120),
      email: str(form, 'email', 200),
      phone: str(form, 'phone', 40),
      whatsapp: str(form, 'whatsapp', 40),
      website: str(form, 'website', 200),
      rightsDeclared: form.get('rightsDeclared') === 'on',
      locale: str(form, 'locale', 5),
    }
    const files = form.getAll('photos').filter((f): f is File => f instanceof File && f.size > 0)

    const errors: SubmissionField[] = []
    if (!isListingType(i.type)) errors.push('type')
    if (!i.name || i.name.length > 120) errors.push('name')
    if (i.town.length > 80) errors.push('town')
    if (i.address.length > 200) errors.push('address')
    if (i.description.length < 20 || i.description.length > 4000) errors.push('description')
    if (!i.contactName || i.contactName.length > 120) errors.push('contactName')
    if (!EMAIL_RE.test(i.email) || i.email.length > 200) errors.push('email')
    if (i.phone && !PhoneST.normalize(i.phone)) errors.push('phone')
    if (i.whatsapp && !PhoneST.normalize(i.whatsapp)) errors.push('whatsapp')
    if (i.website.length > 200) errors.push('website')
    if (
      files.length > SUBMISSION_LIMITS.photos ||
      files.some((f) => f.size > SUBMISSION_LIMITS.photoBytes || !SUBMISSION_LIMITS.types.includes(f.type))
    )
      errors.push('photos')
    if (files.length && !i.rightsDeclared) errors.push('rightsDeclared')
    if (errors.length) return { ok: false, errors }

    const photos: number[] = []
    for (const [n, f] of files.entries()) {
      const file: UploadedFile = { data: Buffer.from(await f.arrayBuffer()), mimetype: f.type, name: f.name || `photo-${n + 1}.jpg`, size: f.size }
      photos.push((await SubmissionSM.createPhoto(file, `${i.name} — photo ${n + 1}`)).id)
    }

    await SubmissionSM.create({
      type: i.type as ListingType,
      name: i.name,
      town: i.town || null,
      address: i.address || null,
      description: i.description,
      contactName: i.contactName,
      email: i.email,
      phone: PhoneST.normalize(i.phone),
      whatsapp: PhoneST.normalize(i.whatsapp),
      website: i.website || null,
      photos,
      rightsDeclared: i.rightsDeclared,
      locale: isLocale(i.locale) ? i.locale : null,
    })

    const team = await SubmissionSM.teamEmail()
    if (team) {
      await MailST.send(team, `[Misebosebo] Nouvelle proposition : ${i.name}`, `${i.type} — ${i.name} (${i.town || '—'})\n${i.contactName} <${i.email}>\n\n${i.description}`)
    }
    return { ok: true }
  },

  async createListing(rawId: string, user: User | null | undefined) {
    if (!user || !isEditorUser(user)) throw new Error('Réservé aux éditeurs et administrateurs.')
    const id = Number(rawId)
    if (!Number.isInteger(id) || id <= 0) throw new Error('Proposition introuvable.')
    const s = await SubmissionSM.get(id, user)
    if (s.status !== 'accepted') throw new Error('Passez d’abord la proposition en « Acceptée » et enregistrez-la.')
    if (s.listing) throw new Error('Une fiche a déjà été créée pour cette proposition.')

    const photos = (s.photos ?? []).map((p) => (typeof p === 'object' ? p.id : p))
    const listing = await ListingSM.createDraft(
      {
        title: s.name,
        type: s.type,
        excerpt: summarize(s.description),
        description: paragraphs(s.description) as never,
        cover: photos[0],
        gallery: photos.slice(1),
        town: s.town,
        address: s.address,
        phone: s.phone,
        whatsapp: s.whatsapp,
        email: s.email,
        website: s.website,
        isDemo: false,
      },
      user,
    )
    await SubmissionSM.linkListing(id, listing.id, user)
    return listing
  },
}
