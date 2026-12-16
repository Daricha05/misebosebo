/**
 * Lance un script Payload sur la PRODUCTION (base Supabase + stockage), depuis le poste de développement.
 * Les réglages sont lus dans .env.seed.local (ignoré par git, jamais chargé par Next) et ne valent que pour
 * cette commande : le .env local n'est pas touché.
 *
 *   npm run seed:prod                                   → contenu de départ
 *   node scripts/prod-run.mjs src/scripts/upload-media.ts → autre script
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

const FILE = '.env.seed.local'
if (!existsSync(FILE)) {
  console.error(`Fichier ${FILE} introuvable (voir docs/DEPLOIEMENT.md, § 3).`)
  process.exit(1)
}
const vars = {}
for (const line of readFileSync(FILE, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
  if (m) vars[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2')
}

const required = ['DATABASE_URL', 'PAYLOAD_SECRET', 'S3_BUCKET', 'S3_ENDPOINT', 'S3_REGION', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY', 'S3_PUBLIC_URL']
const missing = required.filter((k) => !vars[k] || /^<.*>$|A_REMPLIR/.test(vars[k]))
if (missing.length) {
  console.error(`À remplir dans ${FILE} : ${missing.join(', ')}`)
  process.exit(1)
}

let host = '?'
try {
  host = new URL(vars.DATABASE_URL).host
} catch {
  console.error('DATABASE_URL invalide : si le mot de passe contient @ : / # ?, les encoder (@ → %40, # → %23…).')
  process.exit(1)
}
const script = process.argv[2] || 'src/seed/index.ts'
console.log(`› ${script} sur la PRODUCTION (${host})`)

const r = spawnSync('npx', ['payload', 'run', script, ...process.argv.slice(3)], {
  stdio: 'inherit',
  shell: true,
  // NODE_ENV=production : pas de synchronisation automatique du schéma (la production ne change que par migrations)
  env: { ...process.env, DATABASE_SSL: '1', ...vars, NODE_ENV: 'production', NODE_OPTIONS: '--no-deprecation' },
})
process.exit(r.status ?? 1)
