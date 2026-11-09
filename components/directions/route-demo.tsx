import { DemoPage } from '@/components/demo-page';
import type { Locale } from '@/lib/i18n';
import './styles/route-demo.css';

export function RouteDemo({ locale }: { locale: Locale }) {
  return <div className="demo-indigo"><DemoPage locale={locale} /></div>;
}
