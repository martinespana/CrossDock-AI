import { Arrow, Icon, Mark } from '@/components/icons';
import { demoPath, privacyPath, type Locale } from '@/lib/i18n';
import { ScrollFlow } from './route-motion';
import { ProtoFooter, ProtoHeader } from './proto-chrome';
import './styles/proto-base.css';
import './styles/route.css';
import './styles/route-tones.css';

/* Direction B: one trip is the narrative thread, in three stages from loading appointment to invoice. */
const copy = {
  en: {
    nav: [{ href: '#trip', label: 'The trip' }, { href: '#pilot', label: 'Free pilot' }, { href: '#trust', label: 'Security' }, { href: '#road', label: 'Why CrossDock' }],
    title: ['Booked', 'to paid.'],
    lead: 'CrossDock AI reminds the driver of the loading appointment, follows the trip by satellite GPS, WhatsApp and calls, reads the proof of delivery and can leave the trip invoiced and closed in your system.',
    primary: 'Start a free pilot',
    secondary: 'Follow the trip',
    mapLabel: 'Trip from Dallas to San Antonio: the driver is reminded of the loading appointment, a satellite check confirms a current GPS position near Austin, and after delivery the proof of delivery is read.',
    stopsMap: ['Dallas', 'Austin', 'San Antonio'],
    route: 'Dallas → San Antonio',
    chatTimes: ['8:00 AM', '8:01 AM'],
    lastCheck: '11:15 AM',
    events: [
      { time: '7:00 AM', icon: 'clock', title: 'Loading appointment', body: 'Reminder sent to the driver' },
      { time: '11:15 AM', icon: 'signal', title: 'Satellite check', body: 'Current GPS position' },
      { time: '12:54 PM', icon: 'file', title: 'Proof of delivery read', body: 'Ready for review and close' },
    ],
    stagesLabel: 'The three stages of the trip',
    stageWord: 'Stage',
    tms: 'On top of your TMS, ERP and WMS, without replacing them.',
    tripTitle: ['Seven moments where coordination', 'usually breaks. Covered.'],
    before: {
      id: 'stage-before',
      label: 'Before the trip',
      summary: 'We remind the driver of the loading appointment and follow up.',
      stops: [
        { name: 'Loading appointment', title: 'The appointment, reminded and followed up.', body: 'The carrier sets the appointment. CrossDock reminds the driver and follows up so the truck gets to loading on time.', visual: 'appointment' },
      ],
    },
    road: {
      id: 'stage-road',
      label: 'On the road',
      summary: 'Satellite GPS, WhatsApp and calls. The agent can resolve 70% of exceptions.',
      stops: [
        { name: 'Departure', title: 'The trip starts connected.', body: 'The trip comes from your system. The driver receives the instructions on WhatsApp and can reply in the same conversation.', visual: 'chat' },
        { name: 'On the road', title: 'Location, without chasing it.', body: 'CrossDock checks the vehicle’s satellite GPS provider periodically and flags when a position is out of date.', visual: 'gps' },
        { name: 'Exception', title: 'The agent can resolve 70% of exceptions.', body: 'Directly, with no outside intervention. The rest reach your team with the trip’s context and a proposed next step.', visual: 'exception' },
        { name: 'Verification', title: 'A call that leaves useful information.', body: 'A voice agent calls the driver, asks about the trip, the vehicle and the cargo, and summarizes what was reported.', visual: 'call' },
      ],
    },
    after: {
      id: 'stage-after',
      label: 'After delivery',
      summary: 'Proof of delivery read, invoice issued and trip closed in your system.',
      title: 'Delivered to paid.',
      lead: 'Until the proof of delivery is reviewed, the trip stays open and the invoice waits.',
      chain: ['Photo of the proof of delivery', 'Data read and interpreted', 'Your team reviews', 'Invoiced and closed in your system', 'Faster client billing and carrier payment'],
      stops: [
        { name: 'Proof of delivery', title: 'Every proof of delivery, read and interpreted.', body: 'From a photo of the paper document, CrossDock extracts the document type, waybill, destination, date received and weight, ready for your team to review.', visual: 'pod' },
        { name: 'Invoice and close', title: 'Invoiced and closed in your system.', body: 'CrossDock can invoice and leave the trip closed in your system, with positions, messages, calls and proof of delivery in one record. So client billing and carrier payment move faster.', visual: 'close' },
      ],
    },
    appt: { title: 'Loading appointment', time: '7:30 AM', place: 'Dallas', steps: ['Appointment set by the carrier', 'Reminder sent to the driver', 'Follow-up until loading'] },
    chat: { out: 'Hi Carlos. Your Dallas → San Antonio trip has started. Remember the unloading instructions.', in: 'Got it. Heading to San Antonio, no issues.' },
    gps: { title: 'Satellite check', every: 'Every 15 min', last: 'Last check', ok: 'Current GPS' },
    exception: { title: 'Exceptions', rate: 'can be resolved by the agent directly', next: 'Unloading appointment moved: customer update ready for review', tag: 'Review' },
    call: { title: 'Voice agent', status: 'Reported status', statusValue: 'No issues', eta: 'Reported arrival', etaValue: 'In 40 min' },
    pod: { title: 'Proof of delivery read', tag: 'Review', fields: [['Document', 'Proof of delivery'], ['Waybill', 'WB-4821'], ['Destination', 'San Antonio'], ['Received', 'Nov 8 · 12:52 PM'], ['Weight', '42,300 lb']] },
    closed: 'Closed',
    log: [['8:00 AM', 'WhatsApp', 'Instructions answered'], ['11:15 AM', 'Satellite', 'Current GPS'], ['12:10 PM', 'Call', 'No issues reported'], ['12:52 PM', 'Delivery', 'Proof of delivery received'], ['1:10 PM', 'Review', 'Proof of delivery approved'], ['1:11 PM', 'Invoice', 'Invoice issued'], ['1:12 PM', 'Close', 'Trip closed in your system']],
    decide: 'Your team decides.',
    decideBody: 'Agents resolve what they can. People review what matters.',
    pilot: {
      title: ['Prove it on', 'one lane first.'],
      body: 'Pick one lane you already run. CrossDock works it alongside your team, and we compare it against your own numbers before you decide anything.',
      measuresLabel: 'What we measure',
      measures: [
        { title: 'Coordination hours per trip', body: 'The time your team spends chasing positions, calls and messages, before and during the pilot.' },
        { title: 'Days from delivery to invoice', body: 'How long the proof of delivery takes to be reviewed and the trip to be invoiced and closed.' },
        { title: 'Exceptions resolved without intervention', body: 'The share the agent resolves on its own, compared with the 70% it can resolve.' },
      ],
      steps: ['Choose a lane', 'Record today’s baseline', 'Run it and review together', 'Decide with the numbers'],
      stepsLabel: 'How the pilot runs',
      priceLabel: 'How it is priced',
      price: 'The pilot on one lane is free. Before it ends, we give you a clear price to continue, so there are no surprises. Your TMS, ERP and WMS stay in place.',
      cta: 'Start a free pilot',
      ctaNote: 'We start with a 30-minute call to choose the lane.',
    },
    trust: {
      title: ['Drivers consent.', 'You stay in control.'],
      body: 'Questions operations teams ask first, answered plainly. No certifications are claimed here.',
      items: [
        { title: 'Driver consent first', body: 'Drivers are informed and agree before CrossDock writes to or calls them on your behalf.' },
        { title: 'Location from your own provider', body: 'Positions come from the satellite GPS provider your fleet already uses. CrossDock does not install tracking on drivers’ phones.' },
        { title: 'People decide', body: 'The agent prepares and your team reviews where it matters. What a driver says stays recorded as the driver’s report.' },
        { title: 'One record, your data', body: 'Positions, messages, calls and proof of delivery sit in one record for the trip. Your trip data is used to run your operation, not sold.' },
      ],
      privacy: 'Read the privacy policy',
    },
    forTitle: ['Built for operations', 'that live on the road.'],
    audiences: [
      { title: 'Carriers and freight operators', body: 'Follow every vehicle and driver without filling the day with calls, and close trips so you can bill and pay sooner.' },
      { title: 'Shipper logistics teams', body: 'Know how each load is going, give customers answers with context and get every proof of delivery ready to review.' },
      { title: 'E-commerce fulfillment', body: 'Coordinate dispatches, exceptions and proofs of delivery across partners.' },
    ],
    roadTitle: ['We know what happens', 'on the road.'],
    roadBody: 'Our founders have run freight transportation and e-commerce fulfillment businesses in Colombia. CrossDock AI comes from that day-to-day: the missing updates, the document handoffs and the exceptions that do not wait.',
    tags: ['Freight transportation', 'E-commerce fulfillment', 'Colombia'],
    principles: [
      { title: 'People decide.', body: 'Agents resolve what they can and prepare the rest. Your team reviews where needed.' },
      { title: 'Your systems stay.', body: 'CrossDock works on top of your TMS, ERP and WMS.' },
      { title: 'Reported, marked as reported.', body: 'What a driver says is recorded as the driver’s report.' },
    ],
    faq: {
      title: ['Frequently asked', 'questions.'],
      items: [
        { q: 'Which TMS, ERP and GPS providers does it connect with?', a: 'Today we track with Satrack, through its official API or with your portal user if the vehicle has no profile. Trips are registered on the platform or imported from Excel, and the approved proof of delivery reaches you ready to record in your TMS. Use another TMS, ERP or GPS provider? We build the connection with you. We adapt to the way your operation already works, not the other way around.' },
        { q: 'Do I need the driver’s authorization?', a: 'Yes. To track the vehicle and to write to or call the driver, the driver must have authorized it. Without that authorization we do not contact them.' },
        { q: 'What happens if the driver does not answer?', a: 'If an automated call goes unanswered, we call again after 10 minutes. If they still do not answer, we alert the coordinator on WhatsApp. Meanwhile, GPS keeps watching the trip. For a critical event (accident, possible theft) that nobody handles within 5 minutes, we call the company’s alert phone.' },
        { q: 'How long does it take to start?', a: 'We only need to sign a non-disclosure agreement (NDA), have access to your vehicles in your satellite provider and have your drivers’ authorization.' },
        { q: 'How is an unreadable proof of delivery handled?', a: 'OCR reads the photo and proposes the data, but a person always approves it. If the photo is no good, it is rejected with a reason and the driver receives a WhatsApp request for a new document. If a delivery still has no photo, we alert the coordinator at 6 hours and again at 24 hours, and that second alert also reaches the driver.' },
        { q: 'Does it integrate with the RNDC?', a: 'Not yet. We do not transmit to the RNDC today; you report with the proof of delivery we hand you. If it is a priority for you, we build it with you.' },
      ],
    },
    book: 'Book a demo',
    demoTitle: ['Bring your', 'hardest route.'],
    demoBody: 'In 30 minutes we look at how that route is coordinated today and how it would run with CrossDock AI.',
    ticket: { from: 'From', fromValue: 'Your operation today', to: 'To', toValue: 'A demo built around your trips', length: 'Length', lengthValue: '30 min', where: 'Where', whereValue: 'Google Meet', when: 'When', whenValue: 'You choose in Google Calendar' },
    contact: 'Prefer email?',
    footer: 'Every trip, followed through. Built by logistics operators.',
  },
  es: {
    nav: [{ href: '#trip', label: 'El recorrido' }, { href: '#pilot', label: 'Piloto gratis' }, { href: '#trust', label: 'Seguridad' }, { href: '#road', label: 'Por qué CrossDock' }],
    title: ['Del cargue', 'al cobro.'],
    lead: 'CrossDock AI le recuerda la cita de cargue al conductor, sigue el viaje por satelital, WhatsApp y llamadas, lee los cumplidos y puede dejar el viaje facturado y cerrado en tu sistema.',
    primary: 'Empezar un piloto gratis',
    secondary: 'Sigue el recorrido',
    mapLabel: 'Viaje de Bogotá a Medellín: se le recuerda la cita de cargue al conductor, una consulta satelital confirma el GPS vigente cerca de Honda y, después de la entrega, se lee el cumplido.',
    stopsMap: ['Bogotá', 'Honda', 'Medellín'],
    route: 'Bogotá → Medellín',
    chatTimes: ['05:30', '05:31'],
    lastCheck: '09:15',
    events: [
      { time: '04:30', icon: 'clock', title: 'Cita de cargue', body: 'Recordatorio enviado al conductor' },
      { time: '09:15', icon: 'signal', title: 'Consulta satelital', body: 'GPS vigente' },
      { time: '14:54', icon: 'file', title: 'Cumplido leído', body: 'Listo para revisión y cierre' },
    ],
    stagesLabel: 'Las tres etapas del viaje',
    stageWord: 'Etapa',
    tms: 'Sobre tu TMS, ERP y WMS, sin reemplazarlos.',
    tripTitle: ['Siete momentos donde la coordinación', 'suele romperse. Cubiertos.'],
    before: {
      id: 'stage-before',
      label: 'Antes del viaje',
      summary: 'Le recordamos la cita de cargue al conductor y le hacemos seguimiento.',
      stops: [
        { name: 'Cita de cargue', title: 'La cita, recordada y con seguimiento.', body: 'La transportadora asigna la cita. CrossDock se la recuerda al conductor y le hace seguimiento para que llegue a tiempo al cargue.', visual: 'appointment' },
      ],
    },
    road: {
      id: 'stage-road',
      label: 'En la carretera',
      summary: 'Satelital, WhatsApp y llamadas. El agente puede resolver el 70% de las novedades.',
      stops: [
        { name: 'Salida', title: 'El viaje empieza conectado.', body: 'El viaje llega desde tu sistema. El conductor recibe las indicaciones por WhatsApp y puede responder en la misma conversación.', visual: 'chat' },
        { name: 'En ruta', title: 'La ubicación, sin perseguirla.', body: 'CrossDock consulta periódicamente el proveedor satelital del vehículo y avisa cuando una posición está desactualizada.', visual: 'gps' },
        { name: 'Novedad', title: 'El agente puede resolver el 70% de las novedades.', body: 'Directamente, sin intervención externa. Las demás llegan a tu equipo con el contexto del viaje y un próximo paso propuesto.', visual: 'exception' },
        { name: 'Verificación', title: 'Una llamada que deja información útil.', body: 'Un agente de voz llama al conductor, pregunta por el viaje, el vehículo y la carga, y resume lo que reportó.', visual: 'call' },
      ],
    },
    after: {
      id: 'stage-after',
      label: 'Después de la entrega',
      summary: 'Lectura de cumplidos, factura y viaje cerrado en tu sistema.',
      title: 'Del cumplido al cobro.',
      lead: 'Mientras el cumplido no se revisa, el viaje sigue abierto y la factura no sale.',
      chain: ['Foto del cumplido', 'Datos leídos e interpretados', 'Tu equipo revisa', 'Factura y viaje cerrado en tu sistema', 'Cobro al cliente y pago al transportador más ágiles'],
      stops: [
        { name: 'Cumplido', title: 'Cada cumplido, leído e interpretado.', body: 'De una foto del soporte físico salen el tipo de soporte, la remesa, el destino, la fecha de recibido y el peso, listos para que tu equipo los revise.', visual: 'pod' },
        { name: 'Factura y cierre', title: 'Facturado y cerrado en tu sistema.', body: 'CrossDock puede facturar y dejar el viaje cerrado en tu sistema, con posiciones, mensajes, llamadas y cumplido en un solo registro. Así se agilizan el cobro al cliente y el pago al transportador.', visual: 'close' },
      ],
    },
    appt: { title: 'Cita de cargue', time: '05:00', place: 'Bogotá', steps: ['Cita asignada por la transportadora', 'Recordatorio enviado al conductor', 'Seguimiento hasta el cargue'] },
    chat: { out: 'Hola, Carlos. Tu viaje Bogotá → Medellín ya inició. Recuerda las indicaciones de descargue.', in: 'Recibido. Sigo hacia Medellín, sin novedades.' },
    gps: { title: 'Consulta satelital', every: 'Cada 15 min', last: 'Último control', ok: 'GPS vigente' },
    exception: { title: 'Novedades', rate: 'las puede resolver el agente directamente', next: 'Cita de descargue movida: aviso al cliente listo para revisión', tag: 'Revisar' },
    call: { title: 'Agente de voz', status: 'Estado reportado', statusValue: 'Sin novedad', eta: 'Llegada reportada', etaValue: 'En 40 min' },
    pod: { title: 'Cumplido leído', tag: 'Revisar', fields: [['Soporte', 'Cumplido'], ['Remesa', 'RM-4821'], ['Destino', 'Medellín'], ['Recibido', '8 nov · 14:52'], ['Peso', '32.400 kg']] },
    closed: 'Cerrado',
    log: [['05:30', 'WhatsApp', 'Indicaciones respondidas'], ['09:15', 'Satelital', 'GPS vigente'], ['14:10', 'Llamada', 'Sin novedad reportada'], ['14:52', 'Entrega', 'Cumplido recibido'], ['15:10', 'Revisión', 'Cumplido aprobado'], ['15:11', 'Factura', 'Factura emitida'], ['15:12', 'Cierre', 'Viaje cerrado en tu sistema']],
    decide: 'Tu equipo decide.',
    decideBody: 'Los agentes resuelven lo que pueden. Las personas revisan lo importante.',
    pilot: {
      title: ['Compruébalo primero', 'en una ruta.'],
      body: 'Elige una ruta que ya operas. CrossDock la trabaja junto a tu equipo y la comparamos con tus propios números antes de que decidas nada.',
      measuresLabel: 'Qué medimos',
      measures: [
        { title: 'Horas de coordinación por viaje', body: 'El tiempo que tu equipo dedica a perseguir posiciones, llamadas y mensajes, antes y durante el piloto.' },
        { title: 'Días del cumplido a la factura', body: 'Cuánto tarda el cumplido en revisarse y el viaje en facturarse y cerrarse.' },
        { title: 'Novedades resueltas sin intervención', body: 'La proporción que el agente resuelve solo, frente al 70% que puede resolver.' },
      ],
      steps: ['Elegir una ruta', 'Registrar la línea base de hoy', 'Operar y revisar juntos', 'Decidir con los números'],
      stepsLabel: 'Cómo funciona el piloto',
      proof: 'Aún no publicamos resultados de pilotos. Los primeros aparecerán aquí cuando un cliente acepte compartirlos.',
      priceLabel: 'Cómo se cobra',
      price: 'El piloto en una ruta es gratis. Antes de que termine, te damos un precio claro para continuar, sin sorpresas. Tu TMS, ERP y WMS se quedan donde están.',
      cta: 'Empezar un piloto gratis',
      ctaNote: 'Empezamos con una llamada de 30 minutos para elegir la ruta.',
    },
    trust: {
      title: ['El conductor consiente.', 'Tú mantienes el control.'],
      body: 'Las preguntas que primero hacen los equipos de operaciones, respondidas sin rodeos. Aquí no declaramos certificaciones.',
      items: [
        { title: 'Primero, el consentimiento del conductor', body: 'El conductor es informado y acepta antes de que CrossDock le escriba o lo llame en tu nombre.' },
        { title: 'Ubicación desde tu propio proveedor', body: 'Las posiciones vienen del proveedor satelital que tu flota ya usa. CrossDock no instala rastreo en el celular del conductor.' },
        { title: 'Las personas deciden', body: 'El agente prepara y tu equipo revisa donde importa. Lo que dice un conductor queda registrado como su reporte.' },
        { title: 'Un registro, tus datos', body: 'Posiciones, mensajes, llamadas y cumplido quedan en un solo registro del viaje. Los datos de tus viajes se usan para operar, no se venden.' },
      ],
      privacy: 'Leer la política de privacidad',
    },
    forTitle: ['Para operaciones', 'que viven en la carretera.'],
    audiences: [
      { title: 'Transportadoras y operadores de carga', body: 'Sigue cada vehículo y cada conductor sin llenar el día de llamadas, y cierra viajes para cobrar y pagar antes.' },
      { title: 'Equipos de logística de generadores de carga', body: 'Sabe cómo va cada despacho, responde a tus clientes con contexto y recibe cada cumplido listo para revisar.' },
      { title: 'Operaciones de fulfillment y e-commerce', body: 'Coordina despachos, novedades y cumplidos entre aliados.' },
    ],
    roadTitle: ['Sabemos lo que pasa', 'en la carretera.'],
    roadBody: 'Nuestros fundadores han dirigido empresas de transporte de carga y de fulfillment de e-commerce en Colombia. CrossDock AI nace de ese día a día: las actualizaciones que no llegan, los documentos que van y vienen y las novedades que no dan espera.',
    tags: ['Transporte de carga', 'Fulfillment de e-commerce', 'Colombia'],
    principles: [
      { title: 'Las personas deciden.', body: 'Los agentes resuelven lo que pueden y preparan lo demás. Tu equipo revisa cuando hace falta.' },
      { title: 'Tus sistemas se quedan.', body: 'CrossDock trabaja sobre tu TMS, ERP y WMS.' },
      { title: 'Lo reportado, como reportado.', body: 'Lo que dice un conductor queda registrado como su reporte.' },
    ],
    faq: {
      title: ['Preguntas', 'frecuentes.'],
      items: [
        { q: '¿Con qué TMS, ERP y proveedores GPS se conecta?', a: 'Hoy rastreamos con Satrack, por su API oficial o con el usuario del portal si el vehículo no tiene perfil. Los viajes se registran en la plataforma o se importan desde Excel, y el cumplido aprobado te llega listo para registrarlo en tu TMS. ¿Usas otro TMS, ERP o proveedor GPS? Construimos la conexión contigo. Nos adaptamos a la forma en que ya trabaja tu operación, no al revés.' },
        { q: '¿Necesito autorización del conductor?', a: 'Sí. Para seguir el vehículo y para escribirle o llamar al conductor, el conductor tiene que haberlo autorizado. Sin esa autorización no lo contactamos.' },
        { q: '¿Qué pasa si el conductor no contesta?', a: 'Si no contesta una llamada automática, volvemos a llamar a los 10 minutos. Si tampoco contesta, avisamos al coordinador por WhatsApp. Mientras tanto, el GPS sigue vigilando el viaje. Ante una novedad crítica (accidente, posible hurto) que nadie atiende en 5 minutos, llamamos al celular de avisos de la empresa.' },
        { q: '¿Cuánto tarda empezar?', a: 'Solo necesitamos firmar un acuerdo de confidencialidad (NDA), tener acceso a tus vehículos en tu satelital y contar con la autorización de tus conductores.' },
        { q: '¿Cómo se maneja un cumplido ilegible?', a: 'El OCR lee la foto y propone los datos, pero siempre los aprueba una persona. Si la foto no sirve, se rechaza con un motivo y el conductor recibe por WhatsApp la solicitud de un nuevo soporte. Si una entrega sigue sin foto, avisamos al coordinador a las 6 horas y otra vez a las 24 horas, y ese segundo aviso también le llega al conductor.' },
        { q: '¿Se integra con el RNDC?', a: 'Todavía no transmitimos al RNDC; hoy reportas con el cumplido que te entregamos. Si para ti es prioridad, lo construimos contigo.' },
      ],
    },
    book: 'Agendar una demo',
    demoTitle: ['Trae tu ruta', 'más difícil.'],
    demoBody: 'En 30 minutos revisamos cómo se coordina hoy esa ruta y cómo funcionaría con CrossDock AI.',
    ticket: { from: 'Origen', fromValue: 'Tu operación hoy', to: 'Destino', toValue: 'Una demo enfocada en tus viajes', length: 'Duración', lengthValue: '30 min', where: 'Lugar', whereValue: 'Google Meet', when: 'Cuándo', whenValue: 'Eliges en Google Calendar' },
    contact: '¿Prefieres escribirnos?',
    footer: 'Cada viaje, acompañado. Creado por operadores logísticos.',
  },
};

type Copy = (typeof copy)['en'];
type Stop = Copy['road']['stops'][number];

const ROUTE = 'M70 86 C 140 190, 200 246, 330 300 S 540 372, 676 468';
// Above the first stop and below the last, so longer city names clear the road and the cards.
const STOP_LABELS = [{ x: 70, y: 62, textAnchor: 'middle' }, { x: 352, y: 282, textAnchor: 'start' }, { x: 704, y: 508, textAnchor: 'end' }] as const;

function HeroMap({ t }: { t: Copy }) {
  return (
    <figure className="rt-map" role="img" aria-label={t.mapLabel}>
      <svg viewBox="0 0 760 560" fill="none" aria-hidden="true">
        <defs>
          <pattern id="rt-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" className="rt-grid-line" /></pattern>
        </defs>
        <rect width="760" height="560" fill="url(#rt-grid)" />
        <path d="M-20 420 C 120 380, 220 470, 360 430 S 620 300, 790 330" className="rt-road-faint" />
        <path d="M200 -20 C 240 120, 420 160, 470 260 S 520 470, 600 590" className="rt-road-faint" />
        <path d={ROUTE} className="rt-road-base" />
        <path d={ROUTE} className="rt-road-line" pathLength={1} />
        <path d={ROUTE} className="rt-road-dash" />
        {[[70, 86], [330, 300], [676, 468]].map(([x, y], index) => (
          <g key={x}>
            <circle cx={x} cy={y} r="13" className="rt-stop" />
            <circle cx={x} cy={y} r="4.5" className="rt-stop-core" />
            <text {...STOP_LABELS[index]} className="rt-stop-label">{t.stopsMap[index]}</text>
          </g>
        ))}
        <g className="rt-truck">
          <rect x="-17" y="-17" width="34" height="34" rx="8" />
          <path d="M-9 -9h6v6h-6zm12 0h6v6h-6zm-12 12h6v6h-6zm12 0h6v6h-6z" className="rt-truck-mark" />
        </g>
      </svg>
      <ol className="rt-events">
        {t.events.map((event, index) => (
          <li key={event.time} className={`rt-event rt-event-${index + 1}`}>
            <span className="rt-event-icon"><Icon name={event.icon} /></span>
            <div><span className="rt-event-time">{event.time}</span><strong>{event.title}</strong><span>{event.body}</span></div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function StopVisual({ kind, t }: { kind: string; t: Copy }) {
  if (kind === 'appointment') return (
    <div className="rt-card rt-appt" aria-hidden="true">
      <div className="rt-card-head"><Icon name="clock" /><strong>{t.appt.title}</strong><span>Carlos</span></div>
      <p className="rt-appt-time">{t.appt.time}<small>{t.appt.place}</small></p>
      <ul className="rt-appt-steps">
        {t.appt.steps.map((step, i) => <li key={step}><i>{i < 2 ? <Icon name="check" /> : null}</i>{step}</li>)}
      </ul>
    </div>
  );
  if (kind === 'chat') return (
    <div className="rt-card rt-chat" aria-hidden="true">
      <p className="rt-bubble rt-bubble-out">{t.chat.out}<span>{t.chatTimes[0]}</span></p>
      <p className="rt-bubble rt-bubble-in">{t.chat.in}<span>{t.chatTimes[1]}</span></p>
    </div>
  );
  if (kind === 'gps') return (
    <div className="rt-card rt-gps" aria-hidden="true">
      <div className="rt-card-head"><Icon name="signal" /><strong>{t.gps.title}</strong><span>{t.gps.every}</span></div>
      <div className="rt-gps-bars">{Array.from({ length: 12 }, (_, i) => <i key={i} className={i > 9 ? 'is-now' : undefined} />)}</div>
      <div className="rt-gps-foot"><span>{t.gps.last} · {t.lastCheck}</span><b><Icon name="check" />{t.gps.ok}</b></div>
    </div>
  );
  if (kind === 'exception') return (
    <div className="rt-card rt-exception" aria-hidden="true">
      <div className="rt-card-head"><Icon name="alert" /><strong>{t.exception.title}</strong></div>
      <div className="rt-rate"><b>70%</b><span>{t.exception.rate}</span></div>
      <div className="rt-rate-bar"><i /></div>
      <p className="rt-exception-next"><Arrow /><span>{t.exception.next}</span><b className="rt-tag">{t.exception.tag}</b></p>
    </div>
  );
  if (kind === 'call') return (
    <div className="rt-card rt-call" aria-hidden="true">
      <div className="rt-card-head"><Icon name="phone" /><strong>{t.call.title}</strong><span>Carlos</span></div>
      <div className="rt-wave">{[6, 14, 9, 22, 12, 28, 16, 10, 24, 8, 18, 12, 26, 9, 15, 7, 20, 11].map((h, i) => <i key={i} style={{ height: h }} />)}</div>
      <dl><div><dt>{t.call.status}</dt><dd>{t.call.statusValue}</dd></div><div><dt>{t.call.eta}</dt><dd>{t.call.etaValue}</dd></div></dl>
    </div>
  );
  if (kind === 'pod') return (
    <div className="rt-card rt-pod" aria-hidden="true">
      <div className="rt-card-head"><Icon name="file" /><strong>{t.pod.title}</strong><span className="rt-tag">{t.pod.tag}</span></div>
      <div className="rt-pod-body">
        <div className="rt-pod-doc">
          <i /><i /><i /><i /><i />
          <svg viewBox="0 0 80 24" fill="none"><path d="M3 18c7-14 12-16 13-11s-4 12-1 12 7-11 11-10-1 9 3 9 6-7 10-7 2 6 6 6 8-5 14-5 10 1 18 0" /></svg>
          <b />
        </div>
        <dl>{t.pod.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </div>
  );
  return (
    <div className="rt-card rt-log" aria-hidden="true">
      <div className="rt-card-head"><Icon name="route" /><strong>{t.route}</strong><span className="rt-closed"><Icon name="check" />{t.closed}</span></div>
      <ol>{t.log.map(([time, source, note]) => <li key={time}><span>{time}</span><b>{source}</b><em>{note}</em></li>)}</ol>
    </div>
  );
}

function StopRow({ stop, n, t, Title }: { stop: Stop; n: number; t: Copy; Title: 'h3' | 'h4' }) {
  return (
    <li className="rt-stop-row">
      <span className="rt-stop-marker" aria-hidden="true">{n}</span>
      <div className="rt-stop-copy">
        <p className="rt-stop-name">{stop.name}</p>
        <Title>{stop.title}</Title>
        <p>{stop.body}</p>
      </div>
      <StopVisual kind={stop.visual} t={t} />
    </li>
  );
}

export function DirectionRoute({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const demoHref = demoPath(locale);
  const roadStart = t.before.stops.length + 1;
  const afterStart = roadStart + t.road.stops.length;
  return (
    <div className="dx dx-route" lang={locale}>
      <ProtoHeader locale={locale} links={t.nav} demoHref={demoHref} />
      <main id="main">
        <section className="rt-hero" aria-labelledby="rt-hero-title">
          <div className="dx-wrap rt-hero-inner">
            <div className="rt-hero-copy">
              <h1 id="rt-hero-title">{t.title[0]}<br />{t.title[1]}</h1>
              <p className="rt-lead">{t.lead}</p>
              <div className="rt-actions">
                <a className="dx-btn rt-btn" href={demoHref}>{t.primary}<Arrow /></a>
                <a className="dx-link" href="#trip">{t.secondary}</a>
              </div>
            </div>
            <HeroMap t={t} />
          </div>
          <nav className="rt-stages" aria-label={t.stagesLabel}>
            <div className="dx-wrap rt-stages-inner">
              <ol>
                {[t.before, t.road, t.after].map((stage, index) => (
                  <li key={stage.id}>
                    <a href={`#${stage.id}`}>
                      <span className="rt-stages-num" aria-hidden="true">{index + 1}</span>
                      <strong>{stage.label}</strong>
                      <span>{stage.summary}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="rt-stages-tms">{t.tms}</p>
            </div>
          </nav>
        </section>

        <section className="rt-trip" id="trip" aria-labelledby="rt-trip-title">
          <div className="dx-wrap">
            <h2 id="rt-trip-title">{t.tripTitle[0]}<br /><span>{t.tripTitle[1]}</span></h2>
            <ScrollFlow className="rt-flow">
              {[t.before, t.road].map((stage, index) => {
                const first = index ? roadStart : 1;
                return (
                  <div className="rt-stage" id={stage.id} key={stage.id}>
                    <h3 className="rt-stage-title">{t.stageWord} {index + 1} · {stage.label}</h3>
                    <ol className="rt-stops" start={first}>
                      {stage.stops.map((stop, i) => <StopRow key={stop.name} stop={stop} n={first + i} t={t} Title="h4" />)}
                    </ol>
                  </div>
                );
              })}
            </ScrollFlow>
          </div>
        </section>

        <section className="rt-after" id={t.after.id} aria-labelledby="rt-after-title">
          <div className="dx-wrap">
            <p className="rt-stage-title">{t.stageWord} 3 · {t.after.label}</p>
            <h2 id="rt-after-title">{t.after.title}</h2>
            <p className="rt-after-lead">{t.after.lead}</p>
            <ol className="rt-chain">{t.after.chain.map(step => <li key={step}>{step}</li>)}</ol>
            <ScrollFlow className="rt-flow">
              <ol className="rt-stops" start={afterStart}>
                {t.after.stops.map((stop, i) => <StopRow key={stop.name} stop={stop} n={afterStart + i} t={t} Title="h3" />)}
                <li className="rt-stop-row rt-stop-end">
                  <span className="rt-stop-marker" aria-hidden="true"><Mark /></span>
                  <div className="rt-stop-copy"><h3>{t.decide}</h3><p>{t.decideBody}</p></div>
                </li>
              </ol>
            </ScrollFlow>
          </div>
        </section>

        <section className="rt-pilot" id="pilot" aria-labelledby="rt-pilot-title">
          <div className="dx-wrap">
            <h2 id="rt-pilot-title">{t.pilot.title[0]}<br /><span>{t.pilot.title[1]}</span></h2>
            <p className="rt-section-lead">{t.pilot.body}</p>
            <h3 className="rt-subhead">{t.pilot.measuresLabel}</h3>
            <ul className="rt-audiences rt-measures">
              {t.pilot.measures.map(measure => <li key={measure.title}><h4>{measure.title}</h4><p>{measure.body}</p></li>)}
            </ul>
            <div className="rt-pilot-grid">
              <div>
                <h3 className="rt-subhead">{t.pilot.stepsLabel}</h3>
                <ol className="rt-pilot-steps">{t.pilot.steps.map(step => <li key={step}>{step}</li>)}</ol>
              </div>
              <div>
                <h3 className="rt-subhead">{t.pilot.priceLabel}</h3>
                <p className="rt-price">{t.pilot.price}</p>
                <div className="rt-actions">
                  <a className="dx-btn rt-btn" href={demoHref}>{t.pilot.cta}<Arrow /></a>
                  <span className="rt-cta-note">{t.pilot.ctaNote}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rt-for" id="for-who" aria-labelledby="rt-for-title">
          <div className="dx-wrap">
            <h2 id="rt-for-title">{t.forTitle[0]}<br />{t.forTitle[1]}</h2>
            <ul className="rt-audiences">
              {t.audiences.map((audience, index) => (
                <li key={audience.title}>
                  <h3>{audience.title}</h3>
                  <p>{audience.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rt-trust" id="trust" aria-labelledby="rt-trust-title">
          <div className="dx-wrap">
            <h2 id="rt-trust-title">{t.trust.title[0]}<br /><span>{t.trust.title[1]}</span></h2>
            <p className="rt-section-lead">{t.trust.body}</p>
            <ul className="rt-audiences rt-trust-items">
              {t.trust.items.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}
            </ul>
            <p className="rt-trust-link"><a className="dx-link" href={privacyPath(locale)}>{t.trust.privacy}<Arrow /></a></p>
          </div>
        </section>

        <section className="rt-faq" id="faq" aria-labelledby="rt-faq-title">
          <div className="dx-wrap rt-faq-inner">
            <h2 id="rt-faq-title">{t.faq.title[0]}<br /><span>{t.faq.title[1]}</span></h2>
            <div className="rt-faq-list">
              {t.faq.items.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
            </div>
          </div>
        </section>

        <section className="rt-road" id="road" aria-labelledby="rt-road-title">
          <div className="dx-wrap rt-road-inner">
            <div>
              <h2 id="rt-road-title">{t.roadTitle[0]}<br /><span>{t.roadTitle[1]}</span></h2>
              <p className="rt-road-body">{t.roadBody}</p>
              <ul className="rt-tags">{t.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <ul className="rt-principles">
              {t.principles.map(principle => <li key={principle.title}><h3>{principle.title}</h3><p>{principle.body}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="rt-demo" aria-labelledby="rt-demo-title">
          <div className="dx-wrap rt-demo-inner">
            <div>
              <h2 id="rt-demo-title">{t.demoTitle[0]}<br />{t.demoTitle[1]}</h2>
              <p className="rt-demo-body">{t.demoBody}</p>
              <p className="rt-contact">{t.contact} <a href="mailto:martin@cross-dock.ai">martin@cross-dock.ai</a></p>
            </div>
            <div className="rt-ticket">
              <div className="rt-ticket-main">
                <div className="rt-ticket-route">
                  <div><span>{t.ticket.from}</span><strong>{t.ticket.fromValue}</strong></div>
                  <Arrow />
                  <div><span>{t.ticket.to}</span><strong>{t.ticket.toValue}</strong></div>
                </div>
                <dl className="rt-ticket-facts">
                  <div><dt>{t.ticket.length}</dt><dd>{t.ticket.lengthValue}</dd></div>
                  <div><dt>{t.ticket.where}</dt><dd>{t.ticket.whereValue}</dd></div>
                  <div><dt>{t.ticket.when}</dt><dd>{t.ticket.whenValue}</dd></div>
                </dl>
                <a className="dx-btn rt-btn" href={demoHref}>{t.book}<Arrow /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ProtoFooter locale={locale} tagline={t.footer} demoHref={demoHref} />
    </div>
  );
}
