'use client';
import { useState } from 'react';
import { Arrow, Mark } from '@/components/icons';
import { siteConfig } from '@/lib/config';
import { demoPath, homePath, type Locale } from '@/lib/i18n';
import { chromeCopy } from './shared';

export function ProtoHeader({ locale, links, ctaIcon = true, demoHref = demoPath(locale) }: { locale: Locale; links: { href: string; label: string }[]; ctaIcon?: boolean; demoHref?: string }) {
  const [open, setOpen] = useState(false);
  const t = chromeCopy[locale];
  return (
    <header className="ph">
      <div className="ph-inner">
        <a className="ph-wordmark" href={homePath(locale)} aria-label={t.home}><Mark />cross-dock.ai</a>
        <nav className="ph-nav" aria-label={t.nav}>{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <nav className="ph-lang" aria-label={t.language}>
          <a href={homePath('en')} hrefLang="en" lang="en" aria-current={locale === 'en' ? 'page' : undefined}>EN</a>
          <a href={homePath('es')} hrefLang="es" lang="es" aria-current={locale === 'es' ? 'page' : undefined}>ES</a>
        </nav>
        <a className="ph-login" href={siteConfig.appUrl}>{t.login}</a>
        <a className="ph-cta" href={demoHref}>{t.demo}{ctaIcon ? <Arrow /> : null}</a>
        <button type="button" className="ph-menu" aria-expanded={open} aria-controls="ph-mobile" aria-label={open ? t.close : t.open} onClick={() => setOpen(value => !value)}>
          <span aria-hidden="true" className={open ? 'is-open' : undefined}><i /><i /></span>
        </button>
      </div>
      <nav id="ph-mobile" className="ph-mobile" hidden={!open} aria-label={t.nav}>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a className="ph-mobile-login" href={siteConfig.appUrl}>{t.login}</a>
        <a className="ph-mobile-cta" href={demoHref}>{t.demo}<Arrow /></a>
      </nav>
    </header>
  );
}
