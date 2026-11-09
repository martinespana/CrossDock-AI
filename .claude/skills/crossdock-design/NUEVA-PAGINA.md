# Nueva página de producción en CrossDock-AI

Antes de escribir código: lee `AGENTS.md` (Next.js 16 tiene cambios; consulta `node_modules/next/dist/docs/`).

## 1. Componente compartido bilingüe

`components/<page>-page.tsx`, igual que `components/privacy-content.tsx`:

```tsx
import { ProtoFooter, ProtoHeader } from './directions/proto-chrome';
import { navLinks } from './directions/shared';
import { homePath, type Locale } from '@/lib/i18n';
import './directions/styles/proto-base.css';
import './directions/styles/route.css';
import './directions/styles/route-tones.css';

const content = {
  en: { label: 'Pricing', title: 'Simple to start.' },
  es: { label: 'Precios', title: 'Fácil de empezar.' },
};

export function PricingPage({ locale }: { locale: Locale }) {
  const text = content[locale];
  const home = homePath(locale);
  return (
    <div className="dx dx-route" lang={locale}>
      <ProtoHeader locale={locale} links={navLinks[locale].map(link => ({ ...link, href: home + link.href }))} languagePaths={{ en: pricingPath('en'), es: pricingPath('es') }} />
      <main id="main" className="dx-wrap">
        <p className="rt-kicker">{text.label}</p>
        <h1>{text.title}</h1>
      </main>
      <ProtoFooter locale={locale} />
    </div>
  );
}
```

## 2. Rutas (envoltorios finos)

- `app/(english)/<page>/page.tsx` → `export const metadata = localizedMetadata('en', …); export const viewport: Viewport = { themeColor: '#1C2A58' }; export default function X() { return <PricingPage locale="en" />; }`
- `app/(spanish)/es/<page>/page.tsx` → lo mismo con `'es'`.

## 3. Cableado obligatorio

- `lib/i18n.ts`: helper `<page>Path(locale)` y rama de título y descripción en `localizedMetadata`.
- `app/sitemap.ts`: entradas EN + ES con `alternates.languages`.
- Enlaces internos con los helpers de `lib/i18n.ts`, siempre con slash final (`/es/demo/`).

## 4. Estilos

- Primero reutiliza `.dx-btn`, `.rt-btn`, `.rt-kicker`, `.rt-card` y `.rt-stage-title`.
- Lo nuevo va en un archivo propio en `components/directions/styles/`, con prefijo de página y solo tokens `var(--rt-*)`.
- Responsive dentro de los cortes existentes (1100 y 760px).

## 5. Verificación

- Un solo `h1`; `aria-labelledby` en cada sección; SVG decorativo `aria-hidden`; contraste ≥ 4.5:1; texto ≥ 12px.
- Revisa en 1440, 800, 390 y 320px: sin scroll horizontal.
- `pnpm typecheck`, `pnpm build:static`, `pnpm build` y `pnpm check:standalone`.
