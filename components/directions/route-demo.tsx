import { DemoPage } from '@/components/demo-page';
import type { Locale } from '@/lib/i18n';
import { directionPath } from './shared';
import './styles/route-demo.css';

export function RouteDemo({ locale }: { locale: Locale }) {
  const languagePaths = { en: `${directionPath('en', 'route')}demo/`, es: `${directionPath('es', 'route')}demo/` };
  return <div className="demo-indigo"><DemoPage locale={locale} homeHref={directionPath(locale, 'route')} languagePaths={languagePaths} /></div>;
}
