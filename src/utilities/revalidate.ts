import type { CollectionAfterChangeHook, GlobalAfterChangeHook } from 'payload'
import { revalidatePath } from 'next/cache'

/**
 * Le front lit Payload en direct (Local API) en rendu dynamique ; on invalide quand même
 * le cache Next pour les pages éventuellement mises en cache.
 */
const safeRevalidate = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    /* hors contexte Next (seed, CLI) : rien à faire */
  }
}

export const revalidateAll: GlobalAfterChangeHook = ({ doc }) => {
  safeRevalidate()
  return doc
}

export const revalidateDoc: CollectionAfterChangeHook = ({ doc }) => {
  safeRevalidate()
  return doc
}
