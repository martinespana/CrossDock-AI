import { Mark } from '@/components/icons';
import { demoPath, homePath, privacyPath, type Locale } from '@/lib/i18n';
import { chromeCopy } from './shared';

export { ProtoHeader } from './proto-header';

/** Review-only chrome shared by the three direction prototypes. Each direction styles it under its own root class. */
export function ReviewBar({ locale, label }: { locale: Locale; label: string }) {
  const t = chromeCopy[locale];
  return (
    <div className="proto-review-bar" role="note">
      <span><strong>{label}</strong> {t.review}</span>
      <span className="proto-review-links">
        <a href="/brand/directions/">{t.compare}</a>
        <a href={homePath(locale)}>{t.current}</a>
      </span>
    </div>
  );
}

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
          <a href="mailto:martin@cross-dock.ai">martin@cross-dock.ai</a>
          <a href={privacyPath(locale)}>{t.privacy}</a>
        </nav>
      </div>
      <p className="pf-legal">© {new Date().getUTCFullYear()} CrossDock AI. {t.rights}</p>
    </footer>
  );
}
