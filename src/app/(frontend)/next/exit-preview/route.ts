import { draftMode } from 'next/headers'

export async function GET(): Promise<Response> {
  const dm = await draftMode()
  dm.disable()
  return new Response('Aperçu désactivé')
}
