import { Arrow, Icon, Mark } from '@/components/icons';
import { demoPath, type Locale } from '@/lib/i18n';
import { DeskConsole, DeskUseCases } from './desk-interactive';
import { ProtoFooter, ProtoHeader, ReviewBar } from './proto-chrome';
import './styles/proto-base.css';
import './styles/desk.css';

/* Direction C — "Mesa de operaciones": the product resolving a trip is the hero. Evolves the current paper + ink + lime identity. */
const copy = {
  en: {
    review: 'Direction C · Operations desk.',
    nav: [{ href: '#anatomy', label: 'How a trip runs' }, { href: '#workflows', label: 'Workflows' }, { href: '#control', label: 'Who decides' }],
    eyebrow: 'AI agents for logistics operations',
    title: ['AI does the follow-up.', 'Your team makes the call.'],
    lead: 'Satellite GPS, WhatsApp and calls on the same trip. CrossDock AI agents gather the context and prepare the next step for your team to approve.',
    primary: 'Book a demo',
    secondary: 'How a trip runs',
    anatomyLabel: 'How a trip runs',
    anatomyTitle: ['Who does what,', 'minute by minute.'],
    anatomyIntro: 'Agents handle the repetitive follow-up. People keep the decisions that reach customers and partners.',
    lanes: ['Channels', 'CrossDock AI agents', 'Your team'],
    nodes: [
      { lane: 0, time: '10:00', icon: 'message', text: 'Instructions sent on WhatsApp' },
      { lane: 0, time: '10:15', icon: 'signal', text: 'Satellite check: current GPS' },
      { lane: 1, time: '10:20', icon: 'phone', text: 'Driver call, summarized' },
      { lane: 1, time: '10:22', icon: 'file', text: 'Customer update prepared' },
      { lane: 2, time: '10:25', icon: 'check', text: 'Update approved and sent' },
      { lane: 1, time: '11:02', icon: 'file', text: 'Proof of delivery linked to the trip' },
    ],
    anatomyCaption: 'Illustrative trip with sample data.',
    workflowsLabel: 'Workflows',
    workflowsTitle: ['Three workflows.', 'One place to follow them.'],
    controlLabel: 'Who decides',
    controlTitle: ['The AI prepares.', 'Your team decides.'],
    agentsDo: 'What the agents do',
    agentsList: ['Check the vehicle’s satellite GPS provider periodically.', 'Talk with drivers on WhatsApp using the trip’s information.', 'Call drivers to verify and summarize what they reported.', 'Prepare updates, follow-ups and trip records.'],
    teamDoes: 'What your team decides',
    teamList: ['What reaches customers and partners.', 'How an exception gets resolved.', 'When a trip is closed.'],
    worksWith: 'Works with what you already use',
    tools: ['Satellite GPS provider', 'WhatsApp', 'Phone calls', 'Email', 'TMS', 'ERP', 'WMS'],
    founders: 'Built by people who have run freight transportation and e-commerce fulfillment operations in Colombia.',
    demoTitle: ['Bring a real trip', 'to the demo.'],
    demoBody: 'Thirty minutes on Google Meet. We walk through how that trip is coordinated today and how it would run with CrossDock AI.',
    bookingSteps: [
      { title: 'Choose a time', body: 'Pick a date and time in Google Calendar.' },
      { title: 'Tell us about your operation', body: 'Name, company and main interest. A short description is optional.' },
      { title: 'Join the call', body: 'Google Meet details arrive with your confirmation.' },
    ],
    contact: 'Prefer email?',
    footer: 'AI agents for logistics operations. Built by logistics operators.',
  },
  es: {
    review: 'Dirección C · Mesa de operaciones.',
    nav: [{ href: '#anatomy', label: 'Cómo avanza un viaje' }, { href: '#workflows', label: 'Flujos' }, { href: '#control', label: 'Quién decide' }],
    eyebrow: 'Agentes de IA para operaciones logísticas',
    title: ['La IA hace el seguimiento.', 'Tu equipo toma la decisión.'],
    lead: 'Satelital, WhatsApp y llamadas en el mismo viaje. Los agentes de CrossDock AI reúnen el contexto y preparan el siguiente paso para que tu equipo lo apruebe.',
    primary: 'Agendar una demo',
    secondary: 'Cómo avanza un viaje',
    anatomyLabel: 'Cómo avanza un viaje',
    anatomyTitle: ['Quién hace qué,', 'minuto a minuto.'],
    anatomyIntro: 'Los agentes se encargan del seguimiento repetitivo. Las personas conservan las decisiones que llegan a clientes y aliados.',
    lanes: ['Canales', 'Agentes de CrossDock AI', 'Tu equipo'],
    nodes: [
      { lane: 0, time: '10:00', icon: 'message', text: 'Indicaciones enviadas por WhatsApp' },
      { lane: 0, time: '10:15', icon: 'signal', text: 'Consulta satelital: GPS vigente' },
      { lane: 1, time: '10:20', icon: 'phone', text: 'Llamada al conductor, resumida' },
      { lane: 1, time: '10:22', icon: 'file', text: 'Aviso al cliente preparado' },
      { lane: 2, time: '10:25', icon: 'check', text: 'Aviso aprobado y enviado' },
      { lane: 1, time: '11:02', icon: 'file', text: 'Comprobante de entrega asociado al viaje' },
    ],
    anatomyCaption: 'Viaje ilustrativo con datos de ejemplo.',
    workflowsLabel: 'Flujos',
    workflowsTitle: ['Tres flujos.', 'Un solo lugar para seguirlos.'],
    controlLabel: 'Quién decide',
    controlTitle: ['La IA prepara.', 'Tu equipo decide.'],
    agentsDo: 'Lo que hacen los agentes',
    agentsList: ['Consultan periódicamente el proveedor satelital del vehículo.', 'Conversan con los conductores por WhatsApp con la información del viaje.', 'Llaman a los conductores para verificar y resumen lo que reportaron.', 'Preparan avisos, seguimientos y registros del viaje.'],
    teamDoes: 'Lo que decide tu equipo',
    teamList: ['Qué llega a clientes y aliados.', 'Cómo se resuelve una novedad.', 'Cuándo se cierra un viaje.'],
    worksWith: 'Funciona con lo que ya usas',
    tools: ['Proveedor satelital (GPS)', 'WhatsApp', 'Llamadas', 'Correo', 'TMS', 'ERP', 'WMS'],
    founders: 'Creado por personas que han dirigido operaciones de transporte de carga y de fulfillment de e-commerce en Colombia.',
    demoTitle: ['Trae un viaje real', 'a la demo.'],
    demoBody: 'Treinta minutos por Google Meet. Revisamos cómo se coordina hoy ese viaje y cómo funcionaría con CrossDock AI.',
    bookingSteps: [
      { title: 'Elige un horario', body: 'Escoge fecha y hora en Google Calendar.' },
      { title: 'Cuéntanos de tu operación', body: 'Nombre, empresa e interés principal. La descripción es opcional.' },
      { title: 'Conéctate a la llamada', body: 'Los datos de Google Meet llegan con tu confirmación.' },
    ],
    contact: '¿Prefieres escribirnos?',
    footer: 'Agentes de IA para operaciones logísticas. Creado por operadores logísticos.',
  },
};

export function DirectionDesk({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className="dx dx-desk" lang={locale}>
      <ReviewBar locale={locale} label={t.review} />
      <ProtoHeader locale={locale} slug="desk" links={t.nav} />
      <main id="main">
        <section className="dk-hero" aria-labelledby="dk-hero-title">
          <div className="dx-wrap">
            <div className="dk-hero-top">
              <div>
                <p className="dk-eyebrow"><span aria-hidden="true" />{t.eyebrow}</p>
                <h1 id="dk-hero-title">{t.title[0]}<br /><span>{t.title[1]}</span></h1>
              </div>
              <div className="dk-hero-side">
                <p>{t.lead}</p>
                <div className="dk-actions">
                  <a className="dx-btn dk-btn-primary" href={demoPath(locale)}>{t.primary}<Arrow /></a>
                  <a className="dx-link" href="#anatomy">{t.secondary}</a>
                </div>
              </div>
            </div>
            <DeskConsole locale={locale} />
          </div>
        </section>

        <section className="dk-section" id="anatomy" aria-labelledby="dk-anatomy-title">
          <div className="dx-wrap">
            <div className="dk-heading">
              <div><p className="dk-label">{t.anatomyLabel}</p><h2 id="dk-anatomy-title">{t.anatomyTitle[0]}<br />{t.anatomyTitle[1]}</h2></div>
              <p>{t.anatomyIntro}</p>
            </div>
            <div className="dk-lanes" role="list" aria-label={t.anatomyLabel}>
              {t.lanes.map((lane, laneIndex) => (
                <div className={`dk-lane dk-lane-${laneIndex}`} key={lane} role="presentation">
                  <p className="dk-lane-name">{laneIndex === 1 ? <Mark /> : laneIndex === 2 ? <Icon name="team" /> : <Icon name="link" />}{lane}</p>
                  <div className="dk-lane-track">
                    {t.nodes.map((node, index) => node.lane === laneIndex ? (
                      <div className="dk-node" role="listitem" key={node.time} style={{ gridColumn: index + 1 }}>
                        <span className="dk-node-num" aria-hidden="true">{index + 1}</span>
                        <span className="dk-node-time">{node.time}</span>
                        <span className="dk-node-text"><Icon name={node.icon} /><span><span className="visually-hidden">{lane}: </span>{node.text}</span></span>
                      </div>
                    ) : null)}
                  </div>
                </div>
              ))}
            </div>
            <p className="dx-illustrative dk-caption">{t.anatomyCaption}</p>
          </div>
        </section>

        <section className="dk-section dk-section-tint" id="workflows" aria-labelledby="dk-workflows-title">
          <div className="dx-wrap">
            <div className="dk-heading">
              <div><p className="dk-label">{t.workflowsLabel}</p><h2 id="dk-workflows-title">{t.workflowsTitle[0]}<br />{t.workflowsTitle[1]}</h2></div>
            </div>
            <DeskUseCases locale={locale} />
          </div>
        </section>

        <section className="dk-section" id="control" aria-labelledby="dk-control-title">
          <div className="dx-wrap">
            <div className="dk-heading">
              <div><p className="dk-label">{t.controlLabel}</p><h2 id="dk-control-title">{t.controlTitle[0]}<br /><span className="dk-muted">{t.controlTitle[1]}</span></h2></div>
            </div>
            <div className="dk-control">
              <div className="dk-control-col dk-control-agents">
                <h3><Mark />{t.agentsDo}</h3>
                <ul>{t.agentsList.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>
              </div>
              <div className="dk-control-col dk-control-team">
                <h3><Icon name="team" />{t.teamDoes}</h3>
                <ul>{t.teamList.map(item => <li key={item}><Arrow />{item}</li>)}</ul>
              </div>
            </div>
            <div className="dk-tools">
              <p>{t.worksWith}</p>
              <ul>{t.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </div>
            <p className="dk-founders"><Mark />{t.founders}</p>
          </div>
        </section>

        <section className="dk-demo" aria-labelledby="dk-demo-title">
          <div className="dx-wrap dk-demo-inner">
            <div>
              <h2 id="dk-demo-title">{t.demoTitle[0]}<br />{t.demoTitle[1]}</h2>
              <p className="dk-demo-body">{t.demoBody}</p>
              <a className="dx-btn dk-btn-primary" href={demoPath(locale)}>{t.primary}<Arrow /></a>
              <p className="dk-contact">{t.contact} <a href="mailto:martin@cross-dock.ai">martin@cross-dock.ai</a></p>
            </div>
            <ol className="dk-booking">
              {t.bookingSteps.map((item, index) => <li key={item.title}><span aria-hidden="true">{index + 1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></li>)}
            </ol>
          </div>
        </section>
      </main>
      <ProtoFooter locale={locale} tagline={t.footer} />
    </div>
  );
}
