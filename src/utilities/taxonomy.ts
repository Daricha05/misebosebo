import type { Taxonomy } from '@/payload-types'

type Ref = number | Taxonomy | null | undefined

/** Taxonomie peuplée (relation lue avec depth ≥ 1), sinon null. */
export const taxo = (t: Ref): Taxonomy | null => (typeof t === 'object' && t ? t : null)
/** Libellé traduit d'une relation vers `taxonomies`. */
export const label = (t: Ref) => taxo(t)?.label || null
