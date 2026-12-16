import type { CollectionBeforeChangeHook } from 'payload'
import { canPublish } from '@/access/roles'

/** Renseigne l'auteur à la création (utile pour les droits des contributeurs). */
export const setAuthor: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && req.user && !data.author) data.author = req.user.id
  return data
}

/** Un contributeur ne peut jamais publier : ses enregistrements restent des brouillons. */
export const contributorsSaveDrafts: CollectionBeforeChangeHook = ({ data, req }) => {
  if (req.user && !canPublish(req.user) && data._status === 'published') data._status = 'draft'
  return data
}

/** Date de publication automatique à la première publication. */
export const setPublishedAt: CollectionBeforeChangeHook = ({ data }) => {
  if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
  return data
}
