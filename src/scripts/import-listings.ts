/**
 * Import CSV de fiches réelles → fiches BROUILLON (isDemo: false), à relire puis publier dans l'admin.
 *
 *   npx payload run src/scripts/import-listings.ts fiches.csv           import
 *   npx payload run src/scripts/import-listings.ts fiches.csv dry-run   vérification seule (rien n'est écrit)
 *
 * Modèle de fichier : docs/import-listings-template.csv (séparateur « ; » ou « , », UTF-8).
 * Le rapport (lignes créées, erreurs par ligne et colonne) s'affiche et est écrit dans <fichier>.rapport.json.
 */
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ListingImportSA } from '@/services/listings/ListingImportSA'

const args = process.argv.slice(2)
const file = args.find((a) => !/^-*dry-run$/.test(a))
const dryRun = args.some((a) => /^-*dry-run$/.test(a))

if (!file || !fs.existsSync(file)) {
  console.error('Usage : npx payload run src/scripts/import-listings.ts <fichier.csv> [dry-run]')
  process.exit(1)
}

const payload = await getPayload({ config })
const report = await ListingImportSA.run(fs.readFileSync(file, 'utf8'), { dryRun, payload })

console.log(`\n${dryRun ? '[vérification] ' : ''}${report.total} ligne(s) lue(s) — ${report.created.length} ${dryRun ? 'valide(s)' : 'fiche(s) brouillon créée(s)'} — ${report.errors.length} erreur(s)`)
if (report.unknownColumns.length) console.log(`Colonnes ignorées : ${report.unknownColumns.join(', ')}`)
for (const c of report.created) console.log(`  ✓ ligne ${c.line} : ${c.title}${c.id ? ` (#${c.id})` : ''}`)
for (const e of report.errors) console.log(`  ✗ ligne ${e.line}, ${e.column} : ${e.message}`)

const out = path.resolve(`${file}.rapport.json`)
fs.writeFileSync(out, JSON.stringify(report, null, 2))
console.log(`\nRapport : ${out}`)
process.exit(report.errors.length ? 2 : 0)
