'use server'
/**
 * Server actions du front. Les contrôleurs restent minces : authentification, puis appel au SA.
 */
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { getPayloadClient } from '@/services/content/ContentSM'
import { InlineEditSA, type InlineEditInput } from '@/services/inline-edit/InlineEditSA'
import { RequestSA, type RequestInput } from '@/services/requests/RequestSA'
import { SearchSA, type SearchGroup } from '@/services/search/SearchSA'
import { TripSA } from '@/services/trip/TripSA'
import { SubmissionSA } from '@/services/submissions/SubmissionSA'
import type { User } from '@/payload-types'

export async function currentUser(): Promise<User | null> {
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  return (user as User | null) ?? null
}

export async function saveInline(input: InlineEditInput): Promise<{ ok: true; published: boolean } | { ok: false; error: string }> {
  try {
    const r = await InlineEditSA.save(input, await currentUser())
    revalidatePath('/', 'layout')
    return r
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Erreur' }
  }
}

export async function submitRequest(input: RequestInput) {
  return RequestSA.submit(input)
}

/** Formulaire « Proposer mon établissement » (multipart : textes + photos). */
export async function submitListing(form: FormData) {
  return SubmissionSA.submit(form)
}

export async function search(q: string, locale: string): Promise<SearchGroup[]> {
  return SearchSA.search(q, locale)
}

export async function tripListings(ids: number[], locale: string) {
  return TripSA.listings(ids, locale)
}
