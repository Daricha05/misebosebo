import type { CollectionConfig } from 'payload'
import { adminFieldOnly, admins, isAdminUser, ROLES } from '@/access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  auth: { tokenExpiration: 60 * 60 * 12 },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'], group: 'Administration' },
  access: {
    // Le premier utilisateur est créé depuis l'écran « create first user » ; ensuite seuls les admins créent des comptes.
    create: ({ req }) => isAdminUser(req.user),
    delete: admins,
    read: ({ req }) => (isAdminUser(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (isAdminUser(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false),
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      required: true,
      defaultValue: 'contributor',
      saveToJWT: true,
      options: ROLES.map((r) => ({
        label: { admin: 'Administrateur', editor: 'Éditeur', contributor: 'Contributeur' }[r],
        value: r,
      })),
      access: { create: adminFieldOnly, update: adminFieldOnly },
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    // Le tout premier compte devient administrateur
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
}
