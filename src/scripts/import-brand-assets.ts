/**
 * Script ponctuel : importe le médaillon du logo et le panorama du hero (maquette du client),
 * puis les relie au réglage « Logo » et au bloc hero de la page d'accueil.
 * Usage : npx payload run src/scripts/import-brand-assets.ts <dossier-des-fichiers>
 */
import { getPayload } from 'payload'
import path from 'node:path'
import config from '@payload-config'

const dir = process.argv[2]
if (!dir) throw new Error('Dossier des fichiers manquant')

const payload = await getPayload({ config })

const logo = await payload.create({
  collection: 'media',
  data: { alt: 'Logo Misebosebo', credit: 'Misebosebo', consent: true },
  filePath: path.join(dir, 'misebosebo-medaillon.png'),
})
const hero = await payload.create({
  collection: 'media',
  data: {
    alt: 'Côte de Fitovinagny : plage bordée de cocotiers et de cases, au pied des collines, face à l’océan Indien',
    credit: 'Misebosebo',
    consent: true,
    focalX: 30,
    focalY: 50,
  },
  filePath: path.join(dir, 'fitovinagny-panorama-cotier.jpg'),
})

await payload.updateGlobal({ slug: 'settings', data: { logo: logo.id }, locale: 'fr' })

const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, locale: 'fr', depth: 0, draft: true, limit: 1 })
const home = docs[0]
if (!home) throw new Error('Page d’accueil introuvable')
const layout = structuredClone(home.layout ?? [])
const block = layout.find((b) => b.blockType === 'hero')
if (!block || block.blockType !== 'hero') throw new Error('Bloc hero introuvable')
block.image = hero.id
await payload.update({ collection: 'pages', id: home.id, locale: 'fr', data: { layout, _status: 'published' } })

console.log(`Logo #${logo.id}, hero #${hero.id} importés et reliés.`)
process.exit(0)
