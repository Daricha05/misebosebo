import React from 'react'
import Link from 'next/link'
import type { Footer, Setting } from '@/payload-types'
import { Editable as E } from './edit/Editable'
import { hrefOf, Icon, isMedia, Logo, logoSrc } from './ui'
import { NewsletterForm } from './newsletter'

const SOCIAL_ICON: Record<string, string> = { facebook: 'fb', instagram: 'ig', tiktok: 'tt', youtube: 'yt', linkedin: 'link' }
const SOCIAL_NAME: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', linkedin: 'LinkedIn' }

/**
 * Pied de page (maquette « Pied de page tropical ») : paysage en fond (réglage « Image de fond »),
 * marque + présentation + réseaux, colonnes de liens à icône, encart newsletter, barre légale.
 */
export function SiteFooter({ locale, settings, footer, ui }: { locale: string; settings: Setting; footer: Footer; ui: Record<string, string> }) {
  const target = { global: 'footer' as const }
  const social = settings.social ?? []
  const bg = isMedia(footer.background) && footer.background.url ? footer.background : null
  const nl = footer.newsletter?.enabled ? footer.newsletter : null
  const legal = (footer.legalLinks ?? []).map((l) => ({ ...l, href: hrefOf(l.link, locale) })).filter((l) => l.href)
  return (
    <footer
      className={`ft${bg ? ' withbg' : ''}`}
      style={bg ? ({ '--bg': `url("${bg.sizes?.hero?.url || bg.url}")` } as React.CSSProperties) : undefined}
    >
      <div className="in fmain">
        <div className="fbrand">
          <Link className="logo" href={`/${locale}`}>
            <Logo src={logoSrc(settings.logo)} />
            <span>
              <b>{settings.siteName}</b>
              <small>{settings.tagline}</small>
            </span>
          </Link>
          <E as="p" className="fabout" value={footer.about} path="about" target={target} multiline />
          {social.length > 0 && (
            <div className="soc">
              {social.map((s) => (
                <a key={s.id ?? s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={SOCIAL_NAME[s.network] ?? s.network}>
                  <Icon n={SOCIAL_ICON[s.network] || 'globe'} s={20} />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="fcols">
          {(footer.columns ?? []).map((col, i) => (
            <nav key={i} aria-label={col.title ?? undefined}>
              <h4>
                {col.icon && <Icon n={col.icon} s={22} />}
                <E value={col.title} path={`columns.${i}.title`} target={target} />
              </h4>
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
            </nav>
          ))}
        </div>
        {nl && (
          <div className="fnl">
            <h4>
              <Icon n="mail" s={22} />
              <E value={nl.title} path="newsletter.title" target={target} />
            </h4>
            <E as="p" value={nl.text} path="newsletter.text" target={target} multiline />
            <NewsletterForm
              compact
              locale={locale}
              labels={{ email: ui.formEmail, submit: ui.newsletterSubmit, sent: ui.newsletterSent, error: ui.newsletterError }}
            />
          </div>
        )}
      </div>
      <div className="fbar">
        <div className="in">
          <p className="fcopy">
            <E value={footer.copyright} path="copyright" target={target} />
            {footer.origin && (
              <span className="forig">
                <i className="mgflag" aria-hidden="true" />
                <E value={footer.origin} path="origin" target={target} />
              </span>
            )}
          </p>
          {legal.length > 0 && (
            <ul className="flegal">
              {legal.map((l, j) => (
                <li key={j}>
                  <Link href={l.href!}>
                    <E value={l.link?.label} path={`legalLinks.${j}.link.label`} target={target} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}
