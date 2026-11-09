'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Arrow, Icon, Mark } from '@/components/icons';
import type { Locale } from '@/lib/i18n';

/* Interactive pieces of Direction C. Illustrative interface with sample data, based on the platform walkthrough scripts. */
const consoleCopy = {
  en: {
    url: 'app.cross-dock.ai / Trips / DEMO-001',
    sample: 'Illustrative interface · sample data',
    trips: 'Trips',
    list: [
      { id: 'DEMO-001', route: 'Buga → Cali', state: 'Following' },
      { id: 'DEMO-002', route: 'Bogotá → Tunja', state: 'Review' },
      { id: 'DEMO-003', route: 'Medellín → Rionegro', state: 'Delivered' },
    ],
    trip: 'Buga → Cali',
    tripMeta: 'DEMO-001 · Carlos · DEM 001',
    timeline: 'Trip activity',
    events: [
      { step: 1, time: '10:00', icon: 'message', source: 'WhatsApp', text: 'Trip instructions sent to the driver.' },
      { step: 1, time: '10:01', icon: 'message', source: 'WhatsApp', text: 'Driver: “Got it. Heading to Cali.”', driver: true },
      { step: 2, time: '10:15', icon: 'signal', source: 'Satellite', text: 'Position checked with the GPS provider. Current.' },
      { step: 3, time: '10:20', icon: 'phone', source: 'Voice agent', text: 'Verification call completed and summarized.' },
      { step: 4, time: '10:22', icon: 'file', source: 'CrossDock AI', text: 'Customer update drafted for review.', agent: true },
    ],
    team: 'For your team',
    waiting: 'Waiting for trip information…',
    fields: [
      { step: 2, label: 'Last position', value: 'Current GPS · 10:15' },
      { step: 3, label: 'Reported status', value: 'No issues' },
      { step: 3, label: 'Reported arrival', value: 'In 40 min' },
    ],
    reported: 'Reported by the driver on the call.',
    action: 'Customer update',
    draft: 'Hi, trip DEMO-001 is on its way to Cali. The driver reports arriving in about 40 minutes.',
    ready: 'Ready for review',
    approve: 'Approve',
    edit: 'Edit',
    approved: 'Approved by your team · 10:25',
    steps: ['Trip starts', 'Satellite check', 'Driver call', 'Update prepared', 'Your team decides'],
    stepsLabel: 'Walk through the trip',
    prev: 'Previous step',
    next: 'Next step',
    replay: 'Replay from the start',
    stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
  },
  es: {
    url: 'app.cross-dock.ai / Viajes / DEMO-001',
    sample: 'Interfaz ilustrativa · datos de ejemplo',
    trips: 'Viajes',
    list: [
      { id: 'DEMO-001', route: 'Buga → Cali', state: 'En seguimiento' },
      { id: 'DEMO-002', route: 'Bogotá → Tunja', state: 'Revisar' },
      { id: 'DEMO-003', route: 'Medellín → Rionegro', state: 'Entregado' },
    ],
    trip: 'Buga → Cali',
    tripMeta: 'DEMO-001 · Carlos · DEM 001',
    timeline: 'Actividad del viaje',
    events: [
      { step: 1, time: '10:00', icon: 'message', source: 'WhatsApp', text: 'Indicaciones del viaje enviadas al conductor.' },
      { step: 1, time: '10:01', icon: 'message', source: 'WhatsApp', text: 'Conductor: “Recibido. Sigo hacia Cali”.', driver: true },
      { step: 2, time: '10:15', icon: 'signal', source: 'Satelital', text: 'Posición consultada al proveedor GPS. Vigente.' },
      { step: 3, time: '10:20', icon: 'phone', source: 'Agente de voz', text: 'Llamada de verificación realizada y resumida.' },
      { step: 4, time: '10:22', icon: 'file', source: 'CrossDock AI', text: 'Aviso al cliente preparado para revisión.', agent: true },
    ],
    team: 'Para tu equipo',
    waiting: 'Esperando información del viaje…',
    fields: [
      { step: 2, label: 'Última posición', value: 'GPS vigente · 10:15' },
      { step: 3, label: 'Estado reportado', value: 'Sin novedad' },
      { step: 3, label: 'Llegada reportada', value: 'En 40 min' },
    ],
    reported: 'Reportado por el conductor en la llamada.',
    action: 'Aviso al cliente',
    draft: 'Hola, el viaje DEMO-001 va en ruta hacia Cali. El conductor reporta que llega en unos 40 minutos.',
    ready: 'Listo para revisión',
    approve: 'Aprobar',
    edit: 'Editar',
    approved: 'Aprobado por tu equipo · 10:25',
    steps: ['Inicia el viaje', 'Consulta satelital', 'Llamada al conductor', 'Aviso preparado', 'Tu equipo decide'],
    stepsLabel: 'Recorre el viaje',
    prev: 'Paso anterior',
    next: 'Paso siguiente',
    replay: 'Ver desde el inicio',
    stepOf: (step: number, total: number) => `Paso ${step} de ${total}`,
  },
};

export function DeskConsole({ locale }: { locale: Locale }) {
  const t = consoleCopy[locale];
  const total = t.steps.length;
  const [step, setStep] = useState(total);
  const go = (value: number) => setStep(Math.min(total, Math.max(1, value)));
  const events = t.events.filter(event => event.step <= step);
  const fields = t.fields.filter(field => field.step <= step);
  return (
    <div className="dk-console-wrap">
      <div className="dk-console" aria-label={t.sample} role="group">
        <div className="dk-chrome">
          <span className="dk-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="dk-url">{t.url}</span>
          <span className="dk-sample">{t.sample}</span>
        </div>
        <div className="dk-panes">
          <aside className="dk-pane dk-trips" aria-label={t.trips}>
            <p className="dk-pane-title">{t.trips}</p>
            <ul>
              {t.list.map((trip, index) => (
                <li key={trip.id} className={index === 0 ? 'is-active' : undefined}>
                  <strong>{trip.route}</strong>
                  <span>{trip.id}</span>
                  <em className={`dk-state dk-state-${index}`}>{trip.state}</em>
                </li>
              ))}
            </ul>
          </aside>
          <section className="dk-pane dk-activity" aria-label={t.timeline}>
            <div className="dk-trip-head">
              <div><strong>{t.trip}</strong><span>{t.tripMeta}</span></div>
              <span className="dk-live"><i aria-hidden="true" />{t.list[0].state}</span>
            </div>
            <p className="dk-pane-title">{t.timeline}</p>
            <ol className="dk-events">
              {events.map(event => (
                <li key={event.time} className={`${event.agent ? 'is-agent' : ''}${event.driver ? ' is-driver' : ''}${event.step === step ? ' is-new' : ''}`}>
                  <span className="dk-event-time">{event.time}</span>
                  <span className="dk-event-icon"><Icon name={event.icon} /></span>
                  <div><b>{event.source}</b><span>{event.text}</span></div>
                </li>
              ))}
            </ol>
          </section>
          <section className="dk-pane dk-team" aria-label={t.team}>
            <p className="dk-pane-title">{t.team}</p>
            {fields.length === 0 ? <p className="dk-waiting">{t.waiting}</p> : (
              <dl className="dk-fields">{fields.map(field => <div key={field.label} className={field.step === step ? 'is-new' : undefined}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}</dl>
            )}
            {step >= 3 ? <p className="dk-reported">{t.reported}</p> : null}
            {step >= 4 ? (
              <div className={`dk-action${step === 5 ? ' is-approved' : ''}`}>
                <div className="dk-action-head"><Mark /><strong>{t.action}</strong><span>{step === 5 ? <><Icon name="check" />{t.approved}</> : t.ready}</span></div>
                <p>{t.draft}</p>
                {step === 4 ? <div className="dk-action-buttons"><button type="button" onClick={() => go(5)}>{t.approve}</button><span>{t.edit}</span></div> : null}
              </div>
            ) : null}
          </section>
        </div>
      </div>
      <div className="dk-stepper" role="group" aria-label={t.stepsLabel}>
        <p className="dk-stepper-label">{t.stepsLabel}</p>
        <ol>
          {t.steps.map((label, index) => (
            <li key={label}>
              <button type="button" aria-pressed={step === index + 1} className={step > index ? 'is-done' : undefined} onClick={() => go(index + 1)}>
                <span aria-hidden="true">{index + 1}</span>{label}
              </button>
            </li>
          ))}
        </ol>
        <div className="dk-stepper-nav">
          <span className="dk-step-status" aria-live="polite">{t.stepOf(step, total)}: {t.steps[step - 1]}</span>
          {step === total ? <button type="button" onClick={() => go(1)}>{t.replay}</button> : <>
            <button type="button" onClick={() => go(step - 1)} disabled={step === 1} aria-label={t.prev}><Arrow className="dk-flip" /></button>
            <button type="button" onClick={() => go(step + 1)} aria-label={t.next}><Arrow /></button>
          </>}
        </div>
      </div>
    </div>
  );
}

const caseCopy = {
  en: {
    label: 'Choose a workflow',
    cases: [
      {
        id: 'tracking', name: 'Trip tracking', title: 'Know how every trip is going without calling every driver.',
        agent: 'Checks the satellite GPS, follows up on WhatsApp and calls to verify.', team: 'Sees the trip in one place and answers customers with context.',
        ui: { head: 'Today · 3 trips', rows: [['Buga → Cali', 'Current GPS · 10:15', 'ok'], ['Bogotá → Tunja', 'No position for 45 min', 'warn'], ['Medellín → Rionegro', 'Delivered · 11:02', 'done']] },
      },
      {
        id: 'exception', name: 'Exceptions', title: 'When a plan changes, start from the context, not from zero.',
        agent: 'Links the change to the trip, identifies who is affected and drafts the messages.', team: 'Chooses how to resolve it and what to send.',
        ui: { head: 'Unloading appointment moved', rows: [['Before', '12:00', 'muted'], ['Now', '13:30', 'warn'], ['Prepared', 'Message to customer and driver', 'ok']] },
      },
      {
        id: 'documents', name: 'Delivery documents', title: 'Proof of delivery that lands in the right record.',
        agent: 'Receives the proof of delivery, organizes its details and links it to the trip.', team: 'Reviews and closes the trip.',
        ui: { head: 'Proof of delivery · DEMO-003', rows: [['Trip', 'DEMO-003', 'muted'], ['Received by', 'Warehouse, door 4', 'muted'], ['Status', 'Ready to close', 'ok']] },
      },
    ],
    agentLabel: 'What the agents do',
    teamLabel: 'What your team does',
    sample: 'Illustrative interface · sample data',
  },
  es: {
    label: 'Elige un flujo',
    cases: [
      {
        id: 'tracking', name: 'Seguimiento de viajes', title: 'Sabe cómo va cada viaje sin llamar a cada conductor.',
        agent: 'Consulta el satelital, hace seguimiento por WhatsApp y llama para verificar.', team: 'Ve el viaje en un solo lugar y responde a los clientes con contexto.',
        ui: { head: 'Hoy · 3 viajes', rows: [['Buga → Cali', 'GPS vigente · 10:15', 'ok'], ['Bogotá → Tunja', 'Sin posición hace 45 min', 'warn'], ['Medellín → Rionegro', 'Entregado · 11:02', 'done']] },
      },
      {
        id: 'exception', name: 'Novedades', title: 'Cuando cambia el plan, empieza desde el contexto, no desde cero.',
        agent: 'Asocia el cambio al viaje, identifica a quién afecta y prepara los mensajes.', team: 'Elige cómo resolverlo y qué enviar.',
        ui: { head: 'Se movió la cita de descargue', rows: [['Antes', '12:00', 'muted'], ['Ahora', '13:30', 'warn'], ['Preparado', 'Mensaje al cliente y al conductor', 'ok']] },
      },
      {
        id: 'documents', name: 'Documentos de entrega', title: 'Comprobantes que llegan al registro correcto.',
        agent: 'Recibe el comprobante de entrega, organiza sus datos y lo asocia al viaje.', team: 'Revisa y cierra el viaje.',
        ui: { head: 'Comprobante de entrega · DEMO-003', rows: [['Viaje', 'DEMO-003', 'muted'], ['Recibido por', 'Bodega, puerta 4', 'muted'], ['Estado', 'Listo para cerrar', 'ok']] },
      },
    ],
    agentLabel: 'Lo que hacen los agentes',
    teamLabel: 'Lo que hace tu equipo',
    sample: 'Interfaz ilustrativa · datos de ejemplo',
  },
};

export function DeskUseCases({ locale }: { locale: Locale }) {
  const t = caseCopy[locale];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = t.cases.length - 1;
    const next = event.key === 'ArrowRight' ? (index === last ? 0 : index + 1) : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1) : event.key === 'Home' ? 0 : event.key === 'End' ? last : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  const current = t.cases[active];
  return (
    <div className="dk-cases">
      <div className="dk-tabs" role="tablist" aria-label={t.label}>
        {t.cases.map((item, index) => (
          <button key={item.id} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`dk-tab-${item.id}`} aria-selected={active === index} aria-controls={`dk-panel-${item.id}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => onKey(event, index)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="dk-case-panel" role="tabpanel" id={`dk-panel-${current.id}`} aria-labelledby={`dk-tab-${current.id}`}>
        <div className="dk-case-copy">
          <h3>{current.title}</h3>
          <dl>
            <div><dt><Mark />{t.agentLabel}</dt><dd>{current.agent}</dd></div>
            <div><dt><Icon name="team" />{t.teamLabel}</dt><dd>{current.team}</dd></div>
          </dl>
        </div>
        <figure className="dk-case-ui" aria-label={t.sample}>
          <p className="dk-case-ui-head">{current.ui.head}</p>
          <ul>{current.ui.rows.map(([a, b, tone]) => <li key={a}><span>{a}</span><b className={`dk-tone-${tone}`}>{b}</b></li>)}</ul>
          <figcaption>{t.sample}</figcaption>
        </figure>
      </div>
    </div>
  );
}
