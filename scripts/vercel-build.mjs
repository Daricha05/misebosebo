/**
 * Build Vercel (`npm run vercel-build`, utilisé automatiquement par Vercel à la place de `build`).
 * 1. Déploiement de production : applique les migrations (src/migrations) sur la base Supabase, via
 *    DATABASE_URL_MIGRATE (pooler en mode « session »). Les déploiements de prévisualisation ne migrent jamais :
 *    ils partagent la base de production. MIGRATE_ON_BUILD=1 force la migration (ex. projet de préproduction
 *    avec sa propre base).
 * 2. Build Next.js.
 */
import { execSync } from 'node:child_process'

const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } })

const migrate = process.env.VERCEL_ENV === 'production' || process.env.MIGRATE_ON_BUILD === '1'
if (migrate) {
  console.log('› Migrations de la base de données')
  run('npx payload migrate', { MIGRATE_DB: '1', NODE_OPTIONS: '--no-deprecation' })
} else {
  console.log(`› Migrations ignorées (VERCEL_ENV=${process.env.VERCEL_ENV || 'non défini'})`)
}

run('npx next build', { NODE_OPTIONS: '--no-deprecation --max-old-space-size=6144' })
