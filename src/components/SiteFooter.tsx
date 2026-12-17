import React from 'react'
import Link from 'next/link'
import type { Footer, Setting } from '@/payload-types'
import { Editable as E } from './edit/Editable'
import { hrefOf, Icon, Logo, logoSrc } from './ui'
import { PhoneST } from '@/services/tech/PhoneST'

const SOCIAL_ICON: Record<string, string> = { facebook: 'fb', instagram: 'ig', tiktok: 'tt', youtube: 'yt', linkedin: 'link' }

export function SiteFooter({ locale, settings, footer }: { locale: string; settings: Setting; footer: Footer }) {
  const target = { global: 'footer' as const }
  return (
    <footer className="ft">
      <div className="in">
        <div className="fgrid">
          <div>
            <Link className="logo" href={`/${locale}`}>
              <Logo src={logoSrc(settings.logo)} />
              <span>
                <b>{settings.siteName}</b>
                <small>{settings.tagline}</small>
              </span>
            </Link>
            <E as="p" value={footer.about} path="about" target={target} multiline />
            <p className="sig">{settings.frenchSignature}</p>
          </div>
          {(footer.columns ?? []).map((col, i) => (
            <div key={i}>
              <E as="h4" value={col.title} path={`columns.${i}.title`} target={target} />
              <ul>
                {(col.links ?? []).map((l, j) => {
                  const href = hrefOf(l.link, locale)
                  return href ? (
                    <li key={j}>
                      <Link href={href}>
                        <E value={l.link?.label} path={`columns.${i}.links.${j}.link.label`} target={target} />
                      </Link>
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          ))}
          <div>
            <h4>Contact</h4>
            <ul>
              {settings.address && <li>{settings.address}</li>}
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              )}
              {settings.phone && (
                <li>
                  <a href={PhoneST.tel(settings.phone) ?? '#'}>{PhoneST.display(settings.phone)}</a>
                </li>
              )}
            </ul>
            <div className="soc">
              {(settings.social ?? []).map((s) => (
                <a key={s.id ?? s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={s.network} style={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(243,235,221,.08)' }}>
                  <Icon n={SOCIAL_ICON[s.network] || 'globe'} s={19} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="legal">
          <E value={footer.copyright} path="copyright" target={target} />
          <a href="/admin">Administration</a>
        </div>
      </div>
    </footer>
  )
}
