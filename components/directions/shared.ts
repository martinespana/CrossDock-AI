import type { Locale } from '@/lib/i18n';

/** Review-only helpers shared by the three direction prototypes (server and client safe). */
export type DirectionSlug = 'tower' | 'route' | 'desk';

export const directionPath = (locale: Locale, slug: DirectionSlug) => (locale === 'es' ? `/es/directions/${slug}/` : `/directions/${slug}/`);

export const chromeCopy = {
  en: {
    review: 'Visual direction prototype. Not published.',
    compare: 'Compare directions',
    current: 'Current site',
    home: 'CrossDock AI home',
    nav: 'Main navigation',
    open: 'Open navigation',
    close: 'Close navigation',
    language: 'Choose language',
    demo: 'Book a demo',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
  },
  es: {
    review: 'Prototipo de dirección visual. No publicado.',
    compare: 'Comparar direcciones',
    current: 'Sitio actual',
    home: 'Inicio de CrossDock AI',
    nav: 'Navegación principal',
    open: 'Abrir navegación',
    close: 'Cerrar navegación',
    language: 'Elegir idioma',
    demo: 'Agendar una demo',
    privacy: 'Política de privacidad',
    rights: 'Todos los derechos reservados.',
  },
};
