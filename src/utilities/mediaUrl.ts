/**
 * Adresse publique d'un fichier de la médiathèque. Avec Supabase Storage (S3_BUCKET renseigné) : URL publique du
 * bucket (S3_PUBLIC_URL), servie sans passer par Vercel. Sinon : route locale de Payload.
 */
export const mediaStorageEnabled = () => Boolean(process.env.S3_BUCKET)

export const mediaFileURL = ({ filename, prefix }: { filename: string; prefix?: string | null }) => {
  if (!mediaStorageEnabled()) return `/api/media/file/${encodeURIComponent(filename)}`
  const base = (process.env.S3_PUBLIC_URL || '').replace(/\/$/, '')
  return `${base}/${prefix ? `${prefix}/` : ''}${encodeURIComponent(filename)}`
}
