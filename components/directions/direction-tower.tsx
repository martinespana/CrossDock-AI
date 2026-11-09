import { Arrow, Icon, Mark } from '@/components/icons';
import { demoPath, type Locale } from '@/lib/i18n';
import { ProtoFooter, ProtoHeader, ReviewBar } from './proto-chrome';
import './styles/proto-base.css';
import './styles/tower.css';

/* Direction A — "Torre de control": enterprise, editorial, structured. Graphite + cobalt. */
const copy = {
  en: {
    review: 'Direction A · Control tower.',
    nav: [{ href: '#model', label: 'Operating model' }, { href: '#workflows', label: 'Workflows' }, { href: '#principles', label: 'Principles' }],
    kicker: 'AI operations layer for logistics',
    title: ['The AI operations layer', 'for logistics.'],
    lead: 'CrossDock AI agents follow each trip across satellite GPS, WhatsApp, calls and the systems you already run. Then they prepare the update, follow-up or record your team needs to decide.',
    primary: 'Book a demo',
    secondary: 'See the operating model',
    facts: [
      { icon: 'system', title: 'On top of your systems', body: 'Works alongside your TMS, ERP and WMS.' },
      { icon: 'team', title: 'People decide', body: 'Human review where decisions matter.' },
      { icon: 'route', title: 'Built by operators', body: 'Freight and fulfillment experience in Colombia.' },
    ],
    modelLabel: 'Operating model',
    modelTitle: ['One layer between', 'signals, people and systems.'],
    modelIntro: 'CrossDock does not replace your stack. It reads what arrives, adds context from your systems and prepares the next step for review.',
    layers: [
      { name: 'Signals and channels', note: 'What arrives during the trip', items: [['signal', 'Satellite GPS'], ['message', 'WhatsApp'], ['phone', 'Voice calls'], ['mail', 'Email']] },
      { name: 'CrossDock AI agents', note: 'Context, priority, next step', items: [['grid', 'Read the context'], ['clock', 'Track what is pending'], ['file', 'Prepare the next step']] },
      { name: 'Systems of record', note: 'Where your operation already lives', items: [['system', 'TMS'], ['system', 'ERP'], ['system', 'WMS']] },
    ],
    review_rail: 'Human review',
    outputs: ['Customer updates', 'Follow-ups', 'Trip records', 'Next steps'],
    outputsLabel: 'Prepared for your team',
    modelCaption: 'Integrations are configured for each operation during onboarding.',
    problemLabel: 'Where the work stalls',
    quote: ['Freight moves through systems.', 'The coordination still happens between them.'],
    problems: [
      { title: 'Updates arrive in pieces.', body: 'A position in the GPS portal, a reply on WhatsApp, a question by email. Someone has to put the trip together.' },
      { title: 'Every exception restarts the chain.', body: 'A changed appointment or a missed check-in means more calls, more messages and more waiting.' },
      { title: 'The same data gets typed twice.', body: 'Shipment details, documents and records are copied and reconciled by hand.' },
    ],
    stepsLabel: 'How it works',
    stepsTitle: 'Three steps, configured around your operation.',
    steps: [
      { title: 'Connect', body: 'Bring in the channels and systems your team already uses: GPS provider, WhatsApp, email, TMS, ERP.', example: 'Example: a trip is created and its satellite checks begin.' },
      { title: 'Coordinate', body: 'Agents read each signal in the context of the trip, spot what needs attention and keep track of what is pending.', example: 'Example: a driver reports a delay; the agent links it to the trip.' },
      { title: 'Act with review', body: 'Agents prepare the update, follow-up or record. Your team reviews and decides where needed.', example: 'Example: a customer update is ready for review.' },
    ],
    workflowsLabel: 'Workflows',
    workflowsTitle: ['What comes in.', 'What your team gets.'],
    columns: ['Workflow', 'What comes in', 'What CrossDock prepares', 'What your team decides'],
    rows: [
      { icon: 'location', name: 'Trip tracking', input: 'Periodic satellite positions and driver replies on WhatsApp.', prepared: 'One trip log with checks, messages and call notes. A customer update drafted.', decide: 'Whether to send the update.' },
      { icon: 'alert', name: 'Exceptions', input: 'A changed unloading appointment or a missed check-in.', prepared: 'The context gathered, affected parties identified and a next step proposed.', decide: 'How to resolve it.' },
      { icon: 'file', name: 'Delivery documents', input: 'Proof of delivery and shipment paperwork.', prepared: 'An organized record linked to the trip.', decide: 'Approval and closeout.' },
    ],
    workflowsCaption: 'Illustrative workflows. Your demo is set up around your operation.',
    principlesLabel: 'Operating principles',
    principlesTitle: ['Technology your team', 'can stand behind.'],
    principles: [
      { title: 'People stay in charge.', body: 'Agents prepare updates and next steps. Your team reviews decisions where needed.' },
      { title: 'Your systems stay.', body: 'No rip-and-replace. CrossDock works alongside the TMS, ERP and WMS you already run.' },
      { title: 'Reported is not verified.', body: 'What a driver reports is recorded as reported, so your team knows what was confirmed.' },
      { title: 'Built from the inside.', body: 'Our founders have run freight transportation and e-commerce fulfillment businesses in Colombia.' },
    ],
    contact: 'Questions before booking?',
    demoLabel: 'Book a demo',
    demoTitle: ['See it working on', 'one of your workflows.'],
    demoIntro: 'A 30-minute session with our team on Google Meet, focused on your operation.',
    agendaTitle: 'What we cover',
    agenda: ['Your operation today and where follow-up slows down.', 'A walkthrough of the platform on a workflow like yours.', 'Next steps for your team.'],
    bookingTitle: 'How booking works',
    booking: ['Choose a date and time in Google Calendar.', 'Share your name, company and main interest.', 'Receive the Google Meet details by email.'],
    footer: 'The AI operations layer for logistics. Built by logistics operators.',
  },
  es: {
    review: 'Dirección A · Torre de control.',
    nav: [{ href: '#model', label: 'Modelo operativo' }, { href: '#workflows', label: 'Flujos' }, { href: '#principles', label: 'Principios' }],
    kicker: 'Capa de IA para operaciones logísticas',
    title: ['La capa de IA para tu', 'operación logística.'],
    lead: 'Los agentes de CrossDock AI siguen cada viaje entre el satelital, WhatsApp, las llamadas y los sistemas que ya usas. Luego preparan la actualización, el seguimiento o el registro que tu equipo necesita para decidir.',
    primary: 'Agendar una demo',
    secondary: 'Ver el modelo operativo',
    facts: [
      { icon: 'system', title: 'Sobre tus sistemas', body: 'Trabaja junto a tu TMS, ERP y WMS.' },
      { icon: 'team', title: 'Las personas deciden', body: 'Revisión humana donde importa.' },
      { icon: 'route', title: 'Creado por operadores', body: 'Experiencia en transporte y fulfillment en Colombia.' },
    ],
    modelLabel: 'Modelo operativo',
    modelTitle: ['Una capa entre señales,', 'personas y sistemas.'],
    modelIntro: 'CrossDock no reemplaza tus sistemas. Lee lo que llega, suma el contexto de tus sistemas y prepara el siguiente paso para revisión.',
    layers: [
      { name: 'Señales y canales', note: 'Lo que llega durante el viaje', items: [['signal', 'Satelital'], ['message', 'WhatsApp'], ['phone', 'Llamadas'], ['mail', 'Correo']] },
      { name: 'Agentes de CrossDock AI', note: 'Contexto, prioridad, próximo paso', items: [['grid', 'Leer el contexto'], ['clock', 'Seguir lo pendiente'], ['file', 'Preparar el próximo paso']] },
      { name: 'Sistemas de registro', note: 'Donde ya vive tu operación', items: [['system', 'TMS'], ['system', 'ERP'], ['system', 'WMS']] },
    ],
    review_rail: 'Revisión humana',
    outputs: ['Avisos al cliente', 'Seguimientos', 'Registros del viaje', 'Próximos pasos'],
    outputsLabel: 'Listo para tu equipo',
    modelCaption: 'Las integraciones se configuran para cada operación durante la implementación.',
    problemLabel: 'Dónde se frena el trabajo',
    quote: ['La carga se mueve entre sistemas.', 'La coordinación sigue quedando entre ellos.'],
    problems: [
      { title: 'La información llega por partes.', body: 'Una posición en el portal del satelital, una respuesta por WhatsApp, una pregunta por correo. Alguien tiene que armar el viaje.' },
      { title: 'Cada novedad reinicia la cadena.', body: 'Una cita que cambia o un control que no llega significan más llamadas, más mensajes y más espera.' },
      { title: 'Los mismos datos se digitan dos veces.', body: 'Los datos del envío, los documentos y los registros se copian y se concilian a mano.' },
    ],
    stepsLabel: 'Cómo funciona',
    stepsTitle: 'Tres pasos, configurados para tu operación.',
    steps: [
      { title: 'Conectar', body: 'Reúne los canales y sistemas que tu equipo ya usa: proveedor satelital, WhatsApp, correo, TMS, ERP.', example: 'Ejemplo: se crea un viaje y empiezan las consultas al satelital.' },
      { title: 'Coordinar', body: 'Los agentes leen cada señal en el contexto del viaje, detectan lo que necesita atención y siguen lo pendiente.', example: 'Ejemplo: un conductor reporta un retraso y el agente lo asocia al viaje.' },
      { title: 'Actuar con revisión', body: 'Los agentes preparan la actualización, el seguimiento o el registro. Tu equipo revisa y decide cuando hace falta.', example: 'Ejemplo: un aviso al cliente queda listo para revisión.' },
    ],
    workflowsLabel: 'Flujos',
    workflowsTitle: ['Lo que llega.', 'Lo que recibe tu equipo.'],
    columns: ['Flujo', 'Lo que llega', 'Lo que prepara CrossDock', 'Lo que decide tu equipo'],
    rows: [
      { icon: 'location', name: 'Seguimiento de viajes', input: 'Posiciones periódicas del satelital y respuestas del conductor por WhatsApp.', prepared: 'Un solo registro del viaje con controles, mensajes y notas de llamadas. Un aviso al cliente en borrador.', decide: 'Si envía el aviso.' },
      { icon: 'alert', name: 'Novedades', input: 'Una cita de descargue que cambia o un control que no llega.', prepared: 'El contexto reunido, las partes involucradas identificadas y un próximo paso propuesto.', decide: 'Cómo resolverla.' },
      { icon: 'file', name: 'Documentos de entrega', input: 'Comprobantes de entrega y documentos del envío.', prepared: 'Un registro organizado y asociado al viaje.', decide: 'La aprobación y el cierre.' },
    ],
    workflowsCaption: 'Flujos ilustrativos. Tu demo se prepara alrededor de tu operación.',
    principlesLabel: 'Principios de operación',
    principlesTitle: ['Tecnología que tu equipo', 'puede respaldar.'],
    principles: [
      { title: 'Las personas siguen al mando.', body: 'Los agentes preparan actualizaciones y próximos pasos. Tu equipo revisa las decisiones cuando hace falta.' },
      { title: 'Tus sistemas se quedan.', body: 'Sin reemplazos. CrossDock trabaja junto al TMS, ERP y WMS que ya usas.' },
      { title: 'Reportado no es verificado.', body: 'Lo que reporta un conductor queda registrado como reportado, para que tu equipo sepa qué se confirmó.' },
      { title: 'Nace de la operación.', body: 'Nuestros fundadores han dirigido empresas de transporte de carga y de fulfillment de e-commerce en Colombia.' },
    ],
    contact: '¿Preguntas antes de agendar?',
    demoLabel: 'Agendar una demo',
    demoTitle: ['Velo funcionar sobre', 'uno de tus flujos.'],
    demoIntro: 'Una sesión de 30 minutos con nuestro equipo por Google Meet, enfocada en tu operación.',
    agendaTitle: 'Qué revisamos',
    agenda: ['Tu operación hoy y dónde se frena el seguimiento.', 'Un recorrido por la plataforma con un flujo como el tuyo.', 'Próximos pasos para tu equipo.'],
    bookingTitle: 'Cómo se agenda',
    booking: ['Elige fecha y hora en Google Calendar.', 'Comparte tu nombre, empresa e interés principal.', 'Recibe los datos de Google Meet por correo.'],
    footer: 'La capa de IA para tu operación logística. Creado por operadores logísticos.',
  },
};

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`tw-label${light ? ' tw-label-light' : ''}`}>{children}</p>;
}

export function DirectionTower({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className="dx dx-tower" lang={locale}>
      <ReviewBar locale={locale} label={t.review} />
      <ProtoHeader locale={locale} slug="tower" links={t.nav} />
      <main id="main">
        <section className="tw-hero dx-wrap" aria-labelledby="tw-hero-title">
          <Label>{t.kicker}</Label>
          <h1 id="tw-hero-title">{t.title[0]} <br />{t.title[1]}</h1>
          <div className="tw-hero-row">
            <p className="tw-lead">{t.lead}</p>
            <div className="tw-actions">
              <a className="dx-btn tw-btn-primary" href={demoPath(locale)}>{t.primary}<Arrow /></a>
              <a className="dx-link" href="#model">{t.secondary}</a>
            </div>
          </div>
          <ul className="tw-facts">
            {t.facts.map(fact => <li key={fact.title}><Icon name={fact.icon} /><div><strong>{fact.title}</strong><span>{fact.body}</span></div></li>)}
          </ul>
        </section>

        <section className="tw-model" id="model" aria-labelledby="tw-model-title">
          <div className="dx-wrap">
            <div className="tw-split tw-split-dark">
              <div><Label light>{t.modelLabel}</Label></div>
              <div className="tw-heading-block">
                <h2 id="tw-model-title">{t.modelTitle[0]}<br />{t.modelTitle[1]}</h2>
                <p>{t.modelIntro}</p>
              </div>
            </div>
            <figure className="tw-stack" aria-labelledby="tw-model-title">
              <div className="tw-layers">
                {t.layers.map((layer, index) => (
                  <div className={`tw-layer tw-layer-${index + 1}`} key={layer.name}>
                    <div className="tw-layer-head">
                      {index === 1 ? <span className="tw-layer-mark"><Mark /></span> : null}
                      <div><strong>{layer.name}</strong><span>{layer.note}</span></div>
                    </div>
                    <ul className="tw-chips">{layer.items.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}</ul>
                  </div>
                ))}
                <div className="tw-rail" aria-hidden="true"><span>{t.review_rail}</span></div>
              </div>
              <div className="tw-outputs">
                <span className="tw-outputs-label">{t.outputsLabel}</span>
                <ul>{t.outputs.map(output => <li key={output}><Icon name="check" />{output}</li>)}</ul>
              </div>
              <figcaption>{t.modelCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="tw-section dx-wrap" aria-labelledby="tw-problem-title">
          <div className="tw-split">
            <div><Label>{t.problemLabel}</Label></div>
            <div>
              <h2 id="tw-problem-title" className="tw-quote">{t.quote[0]} <span>{t.quote[1]}</span></h2>
              <div className="tw-problems">
                {t.problems.map(problem => <article key={problem.title}><h3>{problem.title}</h3><p>{problem.body}</p></article>)}
              </div>
            </div>
          </div>
        </section>

        <section className="tw-section tw-steps-section" aria-labelledby="tw-steps-title">
          <div className="dx-wrap">
            <div className="tw-split">
              <div><Label>{t.stepsLabel}</Label></div>
              <h2 id="tw-steps-title" className="tw-h2-sm">{t.stepsTitle}</h2>
            </div>
            <ol className="tw-steps">
              {t.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="tw-step-num" aria-hidden="true">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <p className="tw-step-example">{step.example}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="tw-section dx-wrap" id="workflows" aria-labelledby="tw-workflows-title">
          <div className="tw-split">
            <div><Label>{t.workflowsLabel}</Label></div>
            <h2 id="tw-workflows-title">{t.workflowsTitle[0]}<br /><span className="tw-muted">{t.workflowsTitle[1]}</span></h2>
          </div>
          <div className="tw-table" role="table" aria-labelledby="tw-workflows-title">
            <div className="tw-row tw-row-head" role="row">{t.columns.map(column => <span role="columnheader" key={column}>{column}</span>)}</div>
            {t.rows.map(row => (
              <div className="tw-row" role="row" key={row.name}>
                <span role="rowheader" className="tw-row-name"><Icon name={row.icon} />{row.name}</span>
                <span role="cell"><em aria-hidden="true">{t.columns[1]}</em>{row.input}</span>
                <span role="cell"><em aria-hidden="true">{t.columns[2]}</em>{row.prepared}</span>
                <span role="cell" className="tw-decide"><em aria-hidden="true">{t.columns[3]}</em>{row.decide}</span>
              </div>
            ))}
          </div>
          <p className="dx-illustrative tw-caption">{t.workflowsCaption}</p>
        </section>

        <section className="tw-section tw-principles-section" id="principles" aria-labelledby="tw-principles-title">
          <div className="dx-wrap">
            <div className="tw-split">
              <div><Label>{t.principlesLabel}</Label></div>
              <h2 id="tw-principles-title">{t.principlesTitle[0]}<br />{t.principlesTitle[1]}</h2>
            </div>
            <div className="tw-principles">
              {t.principles.map(principle => <article key={principle.title}><h3>{principle.title}</h3><p>{principle.body}</p></article>)}
            </div>
            <p className="tw-contact">{t.contact} <a href="mailto:martin@cross-dock.ai">martin@cross-dock.ai</a></p>
          </div>
        </section>

        <section className="tw-demo" aria-labelledby="tw-demo-title">
          <div className="dx-wrap tw-demo-inner">
            <div>
              <Label light>{t.demoLabel}</Label>
              <h2 id="tw-demo-title">{t.demoTitle[0]}<br />{t.demoTitle[1]}</h2>
              <p className="tw-demo-intro">{t.demoIntro}</p>
              <a className="dx-btn tw-btn-light" href={demoPath(locale)}>{t.primary}<Arrow /></a>
            </div>
            <div className="tw-demo-cols">
              <div><h3>{t.agendaTitle}</h3><ul>{t.agenda.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul></div>
              <div><h3>{t.bookingTitle}</h3><ol>{t.booking.map((item, index) => <li key={item}><span aria-hidden="true">{index + 1}</span>{item}</li>)}</ol></div>
            </div>
          </div>
        </section>
      </main>
      <ProtoFooter locale={locale} tagline={t.footer} />
    </div>
  );
}
