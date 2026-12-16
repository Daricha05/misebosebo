/**
 * Copie les fichiers de la médiathèque locale (dossier media/ : originaux + tailles thumb / card / hero) vers le
 * bucket Supabase Storage. Utile quand une base existante (copie de la base locale) est envoyée en production :
 * les fiches « média » existent déjà, il ne manque que les fichiers. Un fichier déjà présent dans le bucket est ignoré.
 *
 *   npx payload run src/scripts/upload-media.ts [dry-run]
 *
 * Variables S3_* nécessaires (voir .env.example). La base lue est celle de DATABASE_URL.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const dryRun = process.argv.includes('dry-run')
const bucket = process.env.S3_BUCKET
if (!bucket || !process.env.S3_ENDPOINT) {
  console.error('S3_BUCKET et S3_ENDPOINT sont nécessaires (voir .env.example).')
  process.exit(1)
}
const s3 = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION || 'eu-west-3',
  forcePathStyle: true,
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
})
const exists = (Key: string) =>
  s3.send(new HeadObjectCommand({ Bucket: bucket, Key })).then(
    () => true,
    () => false,
  )

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'media', limit: 0, depth: 0, pagination: false })
const dir = path.resolve(process.cwd(), 'media')
let sent = 0
let skipped = 0
const missing: string[] = []

for (const doc of docs) {
  const folder = [doc.prefix, doc._objectKey].filter(Boolean).join('/')
  const files = [
    { filename: doc.filename, mimeType: doc.mimeType },
    ...Object.values(doc.sizes || {}).map((s) => ({ filename: s?.filename, mimeType: s?.mimeType })),
  ].filter((f): f is { filename: string; mimeType: string | null | undefined } => Boolean(f.filename))

  for (const f of files) {
    const local = path.join(dir, f.filename)
    const Key = folder ? `${folder}/${f.filename}` : f.filename
    if (!existsSync(local)) {
      missing.push(f.filename)
      continue
    }
    if (await exists(Key)) {
      skipped++
      continue
    }
    if (!dryRun) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key, Body: readFileSync(local), ContentType: f.mimeType || undefined }))
    }
    sent++
  }
}

console.log(`${dryRun ? '[essai] ' : ''}${sent} fichier(s) envoyé(s), ${skipped} déjà présent(s), ${missing.length} introuvable(s) en local.`)
if (missing.length) console.log('Introuvables :', missing.slice(0, 20).join(', '), missing.length > 20 ? '…' : '')
process.exit(0)
