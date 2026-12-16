/**
 * Sauvegarde de la base (`npm run db:backup`) : pg_dump au format « custom » dans backups/AAAA-MM-JJ_HHMM.dump.
 * Base visée : BACKUP_DATABASE_URL, sinon DATABASE_URL_MIGRATE (Supabase, pooler en mode « session »),
 * sinon DATABASE_URL. Les variables sont lues dans l'environnement puis dans .env.
 * pg_dump doit être d'une version ≥ à celle du serveur (Supabase : PostgreSQL 15 ou 17).
 * Restauration : voir docs/DEPLOIEMENT.md (pg_restore --clean --if-exists --no-owner --no-privileges).
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const env = { ...process.env }
if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2')
  }
}
const url = env.BACKUP_DATABASE_URL || env.DATABASE_URL_MIGRATE || env.DATABASE_URL
if (!url) {
  console.error('Aucune base : renseigner BACKUP_DATABASE_URL, DATABASE_URL_MIGRATE ou DATABASE_URL.')
  process.exit(1)
}

const dir = env.BACKUP_DIR || 'backups'
mkdirSync(dir, { recursive: true })
const stamp = new Date().toISOString().slice(0, 16).replace('T', '_').replace(':', '')
const file = path.join(dir, `${stamp}.dump`)

// Le mot de passe ne s'affiche jamais : seule la machine est indiquée.
console.log(`› Sauvegarde de ${new URL(url).host} vers ${file}`)
const r = spawnSync(env.PG_DUMP || 'pg_dump', ['--format=custom', '--no-owner', '--no-privileges', '--file', file, '--dbname', url], {
  stdio: 'inherit',
  env: { ...env, PGSSLMODE: env.PGSSLMODE || (/localhost|127\.0\.0\.1/.test(url) ? 'prefer' : 'require') },
})
if (r.status !== 0) {
  console.error(r.error ? `pg_dump introuvable (${r.error.message}). Indiquer son chemin avec PG_DUMP.` : 'Échec de pg_dump.')
  process.exit(r.status || 1)
}
console.log(`✓ ${file} (${(statSync(file).size / 1024 / 1024).toFixed(1)} Mo)`)
