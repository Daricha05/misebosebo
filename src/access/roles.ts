import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'

/**
 * Rôles éditoriaux
 * - admin       : tout, y compris la gestion des utilisateurs et des réglages
 * - editor      : crée, modifie et publie tous les contenus
 * - contributor : crée et modifie SES brouillons (actualités, fiches, événements) sans publier
 */
export const ROLES = ['admin', 'editor', 'contributor'] as const
export type Role = (typeof ROLES)[number]

type MaybeUser = PayloadRequest['user']

export const roleOf = (user: MaybeUser): Role | null =>
  user && 'role' in user && user.role ? (user.role as Role) : null

export const isAdminUser = (user: MaybeUser) => roleOf(user) === 'admin'
export const isEditorUser = (user: MaybeUser) => ['admin', 'editor'].includes(roleOf(user) ?? '')
export const isStaffUser = (user: MaybeUser) => roleOf(user) !== null
export const canPublish = isEditorUser

/* ----- collection access ----- */
export const anyone: Access = () => true
export const admins: Access = ({ req }) => isAdminUser(req.user)
export const editors: Access = ({ req }) => isEditorUser(req.user)
export const staff: Access = ({ req }) => isStaffUser(req.user)

/** Lecture publique des documents publiés ; l'équipe voit aussi les brouillons. */
export const publishedOrStaff: Access = ({ req }) => {
  if (isStaffUser(req.user)) return true
  return { _status: { equals: 'published' } } satisfies Where
}

/** Éditeurs : tout. Contributeurs : uniquement leurs propres documents. */
export const editorsOrOwnDocs: Access = ({ req }) => {
  if (isEditorUser(req.user)) return true
  if (roleOf(req.user) === 'contributor' && req.user) {
    return { author: { equals: req.user.id } } satisfies Where
  }
  return false
}

/* ----- field access ----- */
export const adminFieldOnly: FieldAccess = ({ req }) => isAdminUser(req.user)
