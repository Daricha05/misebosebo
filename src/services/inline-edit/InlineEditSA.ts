/**
 * InlineEditSA — Service Applicatif : règles de l'édition directe sur le site.
 * - seuls les utilisateurs connectés de l'équipe peuvent éditer
 * - seuls les champs texte (string) sont modifiables en ligne ; le reste passe par l'admin
 * - les droits Payload (access control) restent appliqués via ContentSM (overrideAccess: false)
 * - un contributeur enregistre un brouillon ; un éditeur publie directement
 */
import { canPublish, isStaffUser } from '@/access/roles'
import { ContentSM, type EditTarget } from '@/services/content/ContentSM'
import { isLocale, type Locale } from '@/i18n/locales'
import type { User } from '@/payload-types'

const VERSIONED = new Set(['pages', 'posts', 'listings', 'events'])
const FORBIDDEN_ROOTS = new Set(['id', 'slug', 'role', 'email', 'password', 'author', '_status', 'createdAt', 'updatedAt'])
const PATH_RE = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)*$/

export type InlineEditInput = { target: EditTarget; path: string; value: string; locale: string }

const getAt = (obj: unknown, parts: string[]) =>
  parts.reduce<unknown>((acc, k) => (acc == null ? acc : (acc as Record<string, unknown>)[k]), obj)

const setAt = (obj: Record<string, unknown>, parts: string[], value: unknown) => {
  let cur: Record<string, unknown> = obj
  parts.slice(0, -1).forEach((k) => {
    if (cur[k] == null) throw new Error('Chemin introuvable')
    cur = cur[k] as Record<string, unknown>
  })
  cur[parts[parts.length - 1]] = value
}

export const InlineEditSA = {
  async save(input: InlineEditInput, user: User | null) {
    if (!user || !isStaffUser(user)) throw new Error('Connexion requise')
    if (!isLocale(input.locale)) throw new Error('Langue inconnue')
    if (!PATH_RE.test(input.path)) throw new Error('Chemin invalide')
    if (typeof input.value !== 'string' || input.value.length > 10000) throw new Error('Valeur invalide')
    const t = input.target
    if (!t.global && !(t.collection && t.id)) throw new Error('Cible invalide')

    const parts = input.path.split('.')
    const root = parts[0]
    if (FORBIDDEN_ROOTS.has(root)) throw new Error('Champ non modifiable en ligne')

    const locale = input.locale as Locale
    const doc = await ContentSM.readForEdit(t, locale, user)
    const current = getAt(doc, parts)
    if (current != null && typeof current !== 'string') throw new Error('Ce champ se modifie dans l’administration')

    const value = input.value.replace(/ /g, ' ').trim()
    const patch: Record<string, unknown> = { [root]: structuredClone(doc[root]) }
    if (parts.length === 1) patch[root] = value
    else setAt(patch, parts, value)

    const versioned = !!t.collection && VERSIONED.has(t.collection)
    const publish = canPublish(user)
    if (versioned) patch._status = publish ? 'published' : 'draft'

    await ContentSM.writeForEdit(t, patch, locale, user, versioned && !publish)
    return { ok: true as const, published: !versioned || publish }
  },
}
