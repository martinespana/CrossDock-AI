import { Mark } from '@/components/icons';
import { siteConfig } from '@/lib/config';
import { demoPath, homePath, privacyPath, type Locale } from '@/lib/i18n';
import { chromeCopy } from './shared';

export { ProtoHeader } from './proto-header';


export function ProtoFooter({ locale, tagline, demoHref = demoPath(locale) }: { locale: Locale; tagline: string; demoHref?: string }) {
  const t = chromeCopy[locale];
  return (
    <footer className="pf">
      <div className="pf-inner">
        <div>
          <a className="ph-wordmark" href={homePath(locale)}><Mark />cross-dock.ai</a>
          <p>{tagline}</p>
        </div>
        <nav aria-label={locale === 'es' ? 'Pie de página' : 'Footer'}>
          <a href={demoHref}>{t.demo}</a>
          <a href={siteConfig.appUrl}>{t.login}</a>
          <a href="mailto:martin@cross-dock.ai">martin@cross-dock.ai</a>
          <a href={privacyPath(locale)}>{t.privacy}</a>
        </nav>
      </div>
      <p className="pf-legal">© {new Date().getUTCFullYear()} CrossDock AI. {t.rights}</p>
    </footer>
  );
}
