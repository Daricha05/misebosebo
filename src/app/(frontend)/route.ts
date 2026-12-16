import { NextResponse, type NextRequest } from 'next/server'
import { pickLocale } from '@/i18n/locales'

/** « / » → redirection vers la langue du visiteur (FR / MG, sinon EN). */
export function GET(req: NextRequest) {
  const locale = pickLocale(req.headers.get('accept-language'))
  return NextResponse.redirect(new URL(`/${locale}`, req.url))
}
