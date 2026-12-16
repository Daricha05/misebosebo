import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getPayloadClient } from '@/services/content/ContentSM'

/** Active le mode brouillon pour la Live Preview / l'aperçu de l'admin (utilisateur connecté requis). */
export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path') || '/'
  if (searchParams.get('secret') !== process.env.PREVIEW_SECRET) return new Response('Accès refusé', { status: 403 })
  if (!path.startsWith('/') || path.startsWith('//')) return new Response('Chemin invalide', { status: 400 })
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return new Response('Connexion requise', { status: 403 })
  const dm = await draftMode()
  dm.enable()
  redirect(path)
}
