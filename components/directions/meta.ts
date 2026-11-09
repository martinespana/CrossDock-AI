import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';
import type { Locale } from '@/lib/i18n';
import { directionPath, type DirectionSlug } from './shared';

const names: Record<DirectionSlug, { en: string; es: string }> = {
  tower: { en: 'Direction A: Control tower', es: 'Dirección A: Torre de control' },
  route: { en: 'Direction B: Indigo route', es: 'Dirección B: Ruta índigo' },
  desk: { en: 'Direction C: Operations desk', es: 'Dirección C: Mesa de operaciones' },
};

/** Review-only pages: never indexed, never canonical to the live site. */
export function directionMetadata(locale: Locale, slug: DirectionSlug): Metadata {
  return {
    metadataBase: new URL(siteConfig.origin),
    title: `${names[slug][locale]} — CrossDock AI (${locale === 'es' ? 'prototipo' : 'prototype'})`,
    description: locale === 'es' ? 'Prototipo de dirección visual para revisión interna.' : 'Visual direction prototype for internal review.',
    alternates: { canonical: directionPath(locale, slug) },
    robots: { index: false, follow: false },
  };
}
