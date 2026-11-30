'use client';

import { useEffect, useState } from 'react';
import { Arrow, Icon, Mark } from '@/components/icons';

type Panel = { status: string; tone: 'ok' | 'alert'; etaLabel: string; eta: string; oldEta?: string; truck: number };
type Row = [string, string, string];
type Step = { you?: boolean; time: string; text: string; action?: string; file?: boolean; set?: Partial<Panel>; log?: Row[] };
export type LiveScenario = { id: string; tab: string; channel: string; you: string; panel: Panel; log: Row[]; steps: Step[] };
export type LiveCopy = {
  id: string; label: string; title: string[]; lead: string; tabsLabel: string;
  turn: string; typing: string; replay: string; cta: string; by: string; scenarios: LiveScenario[];
};

const ROUTE = 'M30 60 C 150 10, 250 110, 380 60 S 620 10, 730 60';

/* Guided simulation: the visitor answers as the driver or the team, scripted CrossDock replies follow, and the trip panel is derived from the steps shown. */
export function LiveDemo({ t, route, places, facts, href }: { t: LiveCopy; route: string; places: string[]; facts: string[][]; href: string }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const s = t.scenarios[active];
  const next = s.steps[shown];
  const waiting = next !== undefined && !next.you;

  useEffect(() => {
    if (!waiting) return;
    const quick = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setShown(n => n + 1), quick ? 300 : 1300);
    return () => window.clearTimeout(timer);
  }, [waiting, active, shown]);

  const done = s.steps.slice(0, shown);
  const panel = done.reduce<Panel>((p, step) => ({ ...p, ...step.set }), s.panel);
  const log = done.reduce<Row[]>((rows, step) => rows.concat(step.log ?? []), s.log);
  const pick = (i: number) => { setActive(i); setShown(0); };

  return (
    <section className="rt-live" id={t.id} aria-labelledby="rt-live-title">
      <div className="dx-wrap">
        <p className="rt-kicker">{t.label}</p>
        <h2 id="rt-live-title">{t.title[0]}<br /><span>{t.title[1]}</span></h2>
        <p className="rt-live-lead">{t.lead}</p>
        <div className="rt-live-tabs" role="group" aria-label={t.tabsLabel}>
          {t.scenarios.map((item, i) => <button type="button" key={item.id} aria-pressed={i === active} onClick={() => pick(i)}>{item.tab}</button>)}
        </div>
        <div className="rt-console rt-live-console">
          <div className="rt-console-bar" aria-hidden="true"><i /><i /><i /><span>app.cross-dock.ai · {s.tab}</span></div>
          <div className="rt-console-body">
            <div className="rt-console-trip">
              <div className="rt-console-head">
                <strong>{route}</strong>
                <b className={`rt-pill rt-live-pill is-${panel.tone}`}>{panel.status}</b>
              </div>
              <div className="rt-console-map" aria-hidden="true">
                <svg viewBox="0 0 760 120" fill="none">
                  <path d={ROUTE} className="rt-road-base" />
                  <path d={ROUTE} className="rt-road-dash" />
                  {[30, 380, 730].map(x => <g key={x}><circle cx={x} cy={60} r="13" className={x === 380 && panel.tone === 'alert' && s.id === 'exception' ? 'rt-stop rt-stop-alert' : 'rt-stop'} /><circle cx={x} cy={60} r="4.5" className="rt-stop-core" /></g>)}
                  <g className="rt-truck" style={{ offsetDistance: `${panel.truck}%` }}><rect x="-17" y="-17" width="34" height="34" rx="8" /><path d="M-9 -9h6v6h-6zm12 0h6v6h-6zm-12 12h6v6h-6zm12 0h6v6h-6z" className="rt-truck-mark" /></g>
                </svg>
                <p className="rt-console-places">{places.map(place => <span key={place}>{place}</span>)}</p>
              </div>
              <dl className="rt-console-facts">
                {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                <div><dt>{panel.etaLabel}</dt><dd>{panel.oldEta && <><s>{panel.oldEta}</s> </>}{panel.eta}</dd></div>
              </dl>
              <ol className="rt-console-log">
                {log.map(([time, source, note]) => <li key={time + source}><span>{time}</span><b>{source}</b><em>{note}</em></li>)}
              </ol>
            </div>
            <div className="rt-console-chat">
              <p className="rt-console-chat-head"><Icon name="message" />{s.channel}</p>
              <div className="rt-live-msgs" aria-live="polite">
                {done.map((step, i) => (
                  <p key={i} className={`rt-msg ${step.you ? 'rt-msg-driver' : 'rt-msg-agent'}`}>
                    {step.file && <Icon name="file" />}{step.text}<span>{step.time}</span>
                  </p>
                ))}
                {waiting && <p className="rt-msg rt-msg-agent rt-live-typing" aria-hidden="true"><i /><i /><i /></p>}
              </div>
              <div className="rt-live-reply">
                <p>{next?.you ? `${t.turn} · ${s.you}` : <><Mark />{t.by}</>}</p>
                {/* One persistent button so keyboard focus survives each turn. */}
                <button type="button" className="dx-btn rt-btn" aria-disabled={waiting} onClick={() => { if (!next) setShown(0); else if (next.you) setShown(n => n + 1); }}>
                  {next ? (next.you ? next.action ?? next.text : t.typing) : t.replay}{!waiting && <Arrow />}
                </button>
              </div>
            </div>
          </div>
        </div>
        <a className="dx-link rt-live-app" href={href}>{t.cta}</a>
      </div>
    </section>
  );
}
