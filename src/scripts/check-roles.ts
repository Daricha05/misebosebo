/**
 * Vérification rapide des règles d'édition en ligne par rôle.
 *   npx payload run src/scripts/check-roles.ts
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { InlineEditSA } from '@/services/inline-edit/InlineEditSA'
import type { User } from '@/payload-types'

const payload = await getPayload({ config })
const email = `contrib-${Date.now()}@example.com`
const contrib = (await payload.create({ collection: 'users', data: { name: 'Contributeur test', email, password: 'Test1234!', role: 'contributor' }, overrideAccess: true })) as User
const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]

const results: string[] = []
try {
  await InlineEditSA.save({ target: { collection: 'pages', id: home.id }, path: 'layout.0.title', value: 'Piratage', locale: 'fr' }, contrib)
  results.push('✗ un contributeur a pu modifier une page')
} catch (e) {
  results.push(`✓ page refusée au contributeur (${(e as Error).message})`)
}
try {
  await InlineEditSA.save({ target: { collection: 'pages', id: home.id }, path: 'layout.0.image', value: '1', locale: 'fr' }, contrib)
  results.push('✗ champ non texte accepté')
} catch {
  results.push('✓ champ non texte refusé')
}
const post = await payload.create({ collection: 'posts', locale: 'fr', data: { title: 'Brouillon contributeur', slug: `test-${Date.now()}`, generateSlug: false, author: contrib.id, _status: 'draft' }, user: contrib, overrideAccess: false, draft: true })
const r = await InlineEditSA.save({ target: { collection: 'posts', id: post.id }, path: 'title', value: 'Titre modifié', locale: 'fr' }, contrib)
const after = await payload.findByID({ collection: 'posts', id: post.id, draft: true })
results.push(r.published ? '✗ le contributeur a publié' : `✓ contributeur : brouillon enregistré (statut ${after._status}, titre « ${after.title} »)`)

await payload.delete({ collection: 'posts', id: post.id })
await payload.delete({ collection: 'users', id: contrib.id })
console.log(results.join('\n'))
process.exit(0)
