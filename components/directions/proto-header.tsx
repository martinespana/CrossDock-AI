'use client';
import { useState, type MouseEvent } from 'react';
import { Arrow, Mark } from '@/components/icons';
import { demoPath, type Locale } from '@/lib/i18n';
import { chromeCopy, directionPath, type DirectionSlug } from './shared';

export function ProtoHeader({ locale, slug, links, ctaIcon = true, demoHref = demoPath(locale) }: { locale: Locale; slug: DirectionSlug; links: { href: string; label: string }[]; ctaIcon?: boolean; demoHref?: string }) {
  const [open, setOpen] = useState(false);
  const t = chromeCopy[locale];
  // Keep review parameters such as ?tone= when switching language.
  const keepQuery = (event: MouseEvent<HTMLAnchorElement>) => { event.currentTarget.search = window.location.search; };
  return (
    <header className="ph">
      <div className="ph-inner">
        <a className="ph-wordmark" href={directionPath(locale, slug)} aria-label={t.home}><Mark />cross-dock.ai</a>
        <nav className="ph-nav" aria-label={t.nav}>{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <nav className="ph-lang" aria-label={t.language}>
          <a href={directionPath('en', slug)} hrefLang="en" lang="en" aria-current={locale === 'en' ? 'page' : undefined} onClick={keepQuery}>EN</a>
          <a href={directionPath('es', slug)} hrefLang="es" lang="es" aria-current={locale === 'es' ? 'page' : undefined} onClick={keepQuery}>ES</a>
        </nav>
        <a className="ph-cta" href={demoHref}>{t.demo}{ctaIcon ? <Arrow /> : null}</a>
        <button type="button" className="ph-menu" aria-expanded={open} aria-controls={`ph-mobile-${slug}`} aria-label={open ? t.close : t.open} onClick={() => setOpen(value => !value)}>
          <span aria-hidden="true" className={open ? 'is-open' : undefined}><i /><i /></span>
        </button>
      </div>
      <nav id={`ph-mobile-${slug}`} className="ph-mobile" hidden={!open} aria-label={t.nav}>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a className="ph-mobile-cta" href={demoHref}>{t.demo}<Arrow /></a>
      </nav>
    </header>
  );
}
