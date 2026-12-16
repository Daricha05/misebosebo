/**
 * /robots.txt (M4). Préproduction : SEO_NOINDEX=1 bloque toute indexation, comme tout déploiement Vercel
 * qui n'est pas la production (prévisualisations de branches).
 * Exclus : back-office, API, aperçu, et pages propres à chaque visiteur (Mon voyage, hors ligne, confirmation newsletter).
 */
import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/utilities/seo'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  const vercelPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'
  if (process.env.SEO_NOINDEX === '1' || vercelPreview) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: {
      userAgent: '*',
      // Les images (médiathèque) doivent rester accessibles aux aperçus Facebook / WhatsApp / X, qui respectent robots.txt.
      allow: ['/', '/api/media/'],
      disallow: ['/admin', '/api/', '/next/', '/*/trip', '/*/offline', '/*/newsletter'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
