import { Arrow, Icon, Mark } from '@/components/icons';
import { demoPath, type Locale } from '@/lib/i18n';
import { ProtoFooter, ProtoHeader } from './proto-chrome';
import { LiveDemo, type LiveCopy } from './route-live';
import { navLinks } from './shared';
import './styles/proto-base.css';
import './styles/route.css';
import './styles/route-tones.css';

/* Direction B: one trip is the narrative thread, in three stages from loading appointment to invoice. */
const copy = {
  en: {
    title: 'Stop chasing trucks.',
    lead: 'AI agents that check the satellite GPS, talk to drivers on WhatsApp and by phone, and log every exception. Your team handles only what needs a person.',
    primary: 'Book a demo',
    tryLive: 'Try CrossDock live',
    route: 'Dallas → San Antonio',
    chatTimes: ['8:00 AM', '8:01 AM'],
    lastCheck: '11:15 AM',
    console: {
      label: 'The CrossDock app: Carlos reports a lane closure on WhatsApp, the agent logs the exception, moves the expected arrival to 4:40 PM and alerts the coordinator.',
      window: 'Trip 0418',
      places: ['Dallas', 'Austin', 'San Antonio'],
      status: ['On the road', 'Exception'],
      facts: [['Driver', 'Carlos'], ['Truck', 'ABC-1234']],
      etaLabel: 'Expected arrival',
      eta: ['2:10 PM', '4:40 PM'],
      log: [['1:15 PM', 'Satellite', 'Current GPS'], ['1:20 PM', 'Exception', 'Lane closure, reported on WhatsApp'], ['1:20 PM', 'Alert', 'Coordinator notified']],
      chat: 'WhatsApp · Carlos',
      driver: ['Lane closure on I-35 near Austin. I’m going to be late.', '1:19 PM'],
      agent: ['Got it, Carlos. I logged the exception and your new arrival time: 4:40 PM. I’ve flagged it for your coordinator.', '1:20 PM'],
      by: 'Answered by the CrossDock agent',
    },
    vs: {
      label: 'With and without',
      title: ['The same trip.', 'Two ways to run it.'],
      without: {
        title: 'Without CrossDock',
        rows: [['7:40 AM', 'You call the driver. No answer.'], ['8:15 AM', 'You text on WhatsApp. Still no reply.'], ['9:05 AM', 'You open the satellite portal in another tab to find the truck.'], ['10:30 AM', 'The customer asks about the load and you don’t have the answer.'], ['11:00 AM', 'You update the spreadsheet by hand.']],
        foot: 'A whole morning on one trip.',
      },
      with: {
        title: 'With CrossDock',
        rows: [['Every 15 min', 'Satellite', 'Current GPS'], ['5:31 AM', 'WhatsApp', 'The driver confirmed the instructions'], ['12:10 PM', 'AI call', 'No issues, arriving in 40 min, as the driver reported'], ['1:20 PM', 'Exception', 'Lane closure, coordinator alerted']],
        foot: 'Your team handles what needs a person.',
      },
    },
    live: {
      id: 'live',
      label: 'CrossDock live',
      title: ['Try it yourself.', 'Choose what happens on the trip.'],
      lead: 'Pick a case and answer as the driver or as your team. The trip panel updates with every step.',
      tabsLabel: 'Choose a case',
      turn: 'Your turn',
      typing: 'CrossDock is replying…',
      replay: 'Play again',
      cta: 'Book a demo',
      by: 'Replies from the CrossDock agent',
      scenarios: [
        {
          id: 'exception', tab: 'Exception on the road', channel: 'WhatsApp · Carlos', you: 'you are Carlos, the driver',
          panel: { status: 'On the road', tone: 'ok', etaLabel: 'Expected arrival', eta: '2:10 PM', truck: 42 },
          log: [['1:15 PM', 'Satellite', 'Current GPS']],
          steps: [
            { you: true, time: '1:19 PM', text: 'Lane closure on I-35 near Austin. I’m going to be late.' },
            { time: '1:19 PM', text: 'Thanks for the heads-up, Carlos. What time do you expect to reach San Antonio?' },
            { you: true, time: '1:20 PM', text: 'Around 4:40 PM.' },
            { time: '1:20 PM', text: 'Done. I logged the exception and your new arrival time: 4:40 PM. I’ve flagged it for your coordinator.', set: { status: 'Exception', tone: 'alert', eta: '4:40 PM', oldEta: '2:10 PM' }, log: [['1:20 PM', 'Exception', 'Lane closure, reported on WhatsApp'], ['1:20 PM', 'Alert', 'Coordinator notified']] },
          ],
        },
        {
          id: 'call', tab: 'Check-in call', channel: 'AI call · Carlos', you: 'you are Carlos, the driver',
          panel: { status: 'On the road', tone: 'ok', etaLabel: 'Expected arrival', eta: '2:10 PM', truck: 62 },
          log: [['12:00 PM', 'Satellite', 'Current GPS']],
          steps: [
            { time: '12:10 PM', text: 'Hi, Carlos. This is CrossDock calling about your trip to San Antonio. How is it going?' },
            { you: true, time: '12:10 PM', text: 'Good, no issues.' },
            { time: '12:11 PM', text: 'Are the truck and the load in good shape? What time do you expect to arrive?' },
            { you: true, time: '12:11 PM', text: 'All good. I’ll be there around 2:00 PM.' },
            { time: '12:12 PM', text: 'Great, that’s logged. Safe travels, Carlos.', set: { etaLabel: 'Reported arrival', eta: '2:00 PM', oldEta: '2:10 PM' }, log: [['12:12 PM', 'Call', 'No issues, arriving at 2:00 PM, as the driver reported']] },
          ],
        },
        {
          id: 'appointment', tab: 'Loading appointment', channel: 'WhatsApp · Carlos', you: 'you are Carlos, the driver',
          panel: { status: 'Appointment set', tone: 'ok', etaLabel: 'Loading appointment', eta: '7:30 AM', truck: 0 },
          log: [['5:30 PM', 'Appointment', 'Set by the carrier: tomorrow 7:30 AM, Dallas']],
          steps: [
            { time: '6:00 PM', text: 'Hi, Carlos. A reminder of your loading appointment tomorrow at 7:30 AM in Dallas. Can you confirm?' },
            { you: true, time: '6:04 PM', text: 'Confirmed, I’ll be there.' },
            { time: '6:04 PM', text: 'Thanks, Carlos. I’ll check in with you before the appointment.', set: { status: 'Confirmed' }, log: [['6:04 PM', 'Appointment', 'Confirmed by the driver']] },
            { time: '6:45 AM', text: 'Good morning, Carlos. Are you on your way to loading?' },
            { you: true, time: '6:46 AM', text: 'Yes, almost there.' },
            { time: '6:46 AM', text: 'Great, that’s logged.', set: { status: 'Heading to loading' }, log: [['6:46 AM', 'Follow-up', 'On the way to loading, as the driver reported']] },
          ],
        },
        {
          id: 'pod', tab: 'Proof of delivery', channel: 'Proof of delivery · Trip 0418', you: 'you are the operations team',
          panel: { status: 'Delivered', tone: 'ok', etaLabel: 'Proof of delivery', eta: 'Pending', truck: 100 },
          log: [['12:52 PM', 'Delivery', 'Load delivered in San Antonio']],
          steps: [
            { you: true, time: '12:55 PM', text: 'pod-WB-4821.jpg', action: 'Upload the proof of delivery photo', file: true },
            { time: '12:56 PM', text: 'I read the document: proof of delivery, waybill WB-4821, San Antonio, received Nov 8 at 12:52 PM, 42,300 lb. Ready for your review.', set: { status: 'To review', tone: 'alert', eta: 'To review' }, log: [['12:56 PM', 'Read', 'Waybill WB-4821, 42,300 lb']] },
            { you: true, time: '1:10 PM', text: 'Approved.', action: 'Approve the proof of delivery' },
            { time: '1:10 PM', text: 'Proof of delivery approved by your team.', set: { status: 'Approved', tone: 'ok', eta: 'Approved' }, log: [['1:10 PM', 'Review', 'Proof of delivery approved']] },
          ],
        },
      ],
    },
    stagesLabel: 'The three stages of the trip',
    stageWord: 'Stage',
    tms: 'On top of your TMS, ERP and WMS, without replacing them.',
    tripLabel: 'The trip',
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
    forLabel: 'Who it is for',
    forTitle: ['Built for operations', 'that live on the road.'],
    audiences: [
      { title: 'Carriers and freight operators', body: 'Follow every vehicle and driver without filling the day with calls, and close trips so you can bill and pay sooner.' },
      { title: 'Shipper logistics teams', body: 'Know how each load is going, give customers answers with context and get every proof of delivery ready to review.' },
      { title: 'E-commerce fulfillment', body: 'Coordinate dispatches, exceptions and proofs of delivery across partners.' },
    ],
    roadLabel: 'Why CrossDock',
    roadTitle: ['We know what happens', 'on the road.'],
    roadBody: 'Our founders have run freight transportation and e-commerce fulfillment businesses in Colombia. CrossDock AI comes from that day-to-day: the missing updates, the document handoffs and the exceptions that do not wait.',
    tags: ['Freight transportation', 'E-commerce fulfillment', 'Colombia'],
    principles: [
      { title: 'People decide.', body: 'Agents resolve what they can and prepare the rest. Your team reviews where needed.' },
      { title: 'Your systems stay.', body: 'CrossDock works on top of your TMS, ERP and WMS.' },
      { title: 'Reported, marked as reported.', body: 'What a driver says is recorded as the driver’s report.' },
    ],
    demoTitle: ['Bring your', 'hardest route.'],
    demoBody: 'In 30 minutes we look at how that route is coordinated today and how it would run with CrossDock AI.',
    ticket: { from: 'From', fromValue: 'Your operation today', to: 'To', toValue: 'A demo built around your trips', length: 'Length', lengthValue: '30 min', where: 'Where', whereValue: 'Google Meet', when: 'When', whenValue: 'You choose in Google Calendar' },
    contact: 'Prefer email?',
  },
  es: {
    title: 'Deja de perseguir camiones.',
    lead: 'Agentes de IA que consultan el satelital, hablan con el conductor por WhatsApp y por teléfono, y registran cada novedad. Tu equipo atiende solo lo que necesita una persona.',
    primary: 'Agendar una demo',
    tryLive: 'Prueba CrossDock en vivo',
    route: 'Bogotá → Buenaventura',
    chatTimes: ['05:30', '05:31'],
    lastCheck: '13:15',
    console: {
      label: 'La aplicación de CrossDock: Carlos reporta por WhatsApp un cierre en La Línea, el agente registra la novedad, mueve la llegada prevista a las 16:40 y avisa al coordinador.',
      window: 'Viaje 0418',
      places: ['Bogotá', 'La Línea', 'Buenaventura'],
      status: ['En ruta', 'Con novedad'],
      facts: [['Conductor', 'Carlos'], ['Placa', 'ABC123']],
      etaLabel: 'Llegada prevista',
      eta: ['14:10', '16:40'],
      log: [['13:15', 'Satelital', 'GPS vigente'], ['13:20', 'Novedad', 'Cierre en la vía, reportado por WhatsApp'], ['13:20', 'Aviso', 'Coordinador avisado']],
      chat: 'WhatsApp · Carlos',
      driver: ['Hay un cierre en La Línea. Voy a llegar tarde.', '13:19'],
      agent: ['Entendido, Carlos. Registré la novedad y tu nueva hora de llegada: 16:40. Ya dejé el aviso para el coordinador.', '13:20'],
      by: 'Respuesta del agente de CrossDock',
    },
    vs: {
      label: 'Sin y con',
      title: ['El mismo viaje.', 'Dos maneras de llevarlo.'],
      without: {
        title: 'Sin CrossDock',
        rows: [['07:40', 'Llamas al conductor. No contesta.'], ['08:15', 'Le escribes por WhatsApp. Sigue sin responder.'], ['09:05', 'Abres el satelital en otra pestaña para ver dónde va.'], ['10:30', 'El cliente pregunta por su carga y no tienes la respuesta.'], ['11:00', 'Actualizas el Excel a mano.']],
        foot: 'Toda la mañana en un solo viaje.',
      },
      with: {
        title: 'Con CrossDock',
        rows: [['Cada 15 min', 'Satelital', 'GPS vigente'], ['05:31', 'WhatsApp', 'El conductor confirmó las indicaciones'], ['12:10', 'Llamada con IA', 'Sin novedad, llega en 40 min, según el conductor'], ['13:20', 'Novedad', 'Cierre en la vía, coordinador avisado']],
        foot: 'Tu equipo atiende lo que necesita una persona.',
      },
    },
    live: {
      id: 'en-vivo',
      label: 'CrossDock en vivo',
      title: ['Pruébalo tú.', 'Elige qué pasa en el viaje.'],
      lead: 'Elige un caso y responde como el conductor o como tu equipo. El panel del viaje se actualiza con cada paso.',
      tabsLabel: 'Elige un caso',
      turn: 'Tu turno',
      typing: 'CrossDock está respondiendo…',
      replay: 'Repetir',
      cta: 'Agendar una demo',
      by: 'Respuestas del agente de CrossDock',
      scenarios: [
        {
          id: 'exception', tab: 'Novedad en ruta', channel: 'WhatsApp · Carlos', you: 'eres Carlos, el conductor',
          panel: { status: 'En ruta', tone: 'ok', etaLabel: 'Llegada prevista', eta: '14:10', truck: 42 },
          log: [['13:15', 'Satelital', 'GPS vigente']],
          steps: [
            { you: true, time: '13:19', text: 'Hay un cierre en La Línea. Voy a llegar tarde.' },
            { time: '13:19', text: 'Gracias por avisar, Carlos. ¿A qué hora calculas llegar a Buenaventura?' },
            { you: true, time: '13:20', text: 'Como a las 16:40.' },
            { time: '13:20', text: 'Listo. Registré la novedad y tu nueva hora de llegada: 16:40. Ya dejé el aviso para el coordinador.', set: { status: 'Con novedad', tone: 'alert', eta: '16:40', oldEta: '14:10' }, log: [['13:20', 'Novedad', 'Cierre en la vía, reportado por WhatsApp'], ['13:20', 'Aviso', 'Coordinador avisado']] },
          ],
        },
        {
          id: 'call', tab: 'Llamada de seguimiento', channel: 'Llamada con IA · Carlos', you: 'eres Carlos, el conductor',
          panel: { status: 'En ruta', tone: 'ok', etaLabel: 'Llegada prevista', eta: '14:10', truck: 62 },
          log: [['12:00', 'Satelital', 'GPS vigente']],
          steps: [
            { time: '12:10', text: 'Hola, Carlos. Te llamo de CrossDock por el viaje a Buenaventura. ¿Cómo va todo?' },
            { you: true, time: '12:10', text: 'Bien, sin novedad.' },
            { time: '12:11', text: '¿El vehículo y la carga van en orden? ¿A qué hora calculas llegar?' },
            { you: true, time: '12:11', text: 'Todo en orden. Llego como a las 14:00.' },
            { time: '12:12', text: 'Perfecto, queda registrado. Buen viaje, Carlos.', set: { etaLabel: 'Llegada reportada', eta: '14:00', oldEta: '14:10' }, log: [['12:12', 'Llamada', 'Sin novedad, llega a las 14:00, según el conductor']] },
          ],
        },
        {
          id: 'appointment', tab: 'Cita de cargue', channel: 'WhatsApp · Carlos', you: 'eres Carlos, el conductor',
          panel: { status: 'Cita asignada', tone: 'ok', etaLabel: 'Cita de cargue', eta: '05:00', truck: 0 },
          log: [['17:30', 'Cita', 'Asignada por la transportadora: mañana 05:00, Bogotá']],
          steps: [
            { time: '18:00', text: 'Hola, Carlos. Te recuerdo tu cita de cargue mañana a las 05:00 en Bogotá. ¿Me confirmas?' },
            { you: true, time: '18:04', text: 'Confirmado, allá estaré.' },
            { time: '18:04', text: 'Gracias, Carlos. Mañana te escribo antes de la cita.', set: { status: 'Cita confirmada' }, log: [['18:04', 'Cita', 'Confirmada por el conductor']] },
            { time: '04:15', text: 'Buenos días, Carlos. ¿Ya vas en camino al cargue?' },
            { you: true, time: '04:16', text: 'Sí, voy llegando.' },
            { time: '04:16', text: 'Perfecto, queda registrado.', set: { status: 'Llegando al cargue' }, log: [['04:16', 'Seguimiento', 'En camino al cargue, según el conductor']] },
          ],
        },
        {
          id: 'pod', tab: 'Cumplido', channel: 'Cumplidos · Viaje 0418', you: 'eres el equipo de operaciones',
          panel: { status: 'Entregado', tone: 'ok', etaLabel: 'Cumplido', eta: 'Pendiente', truck: 100 },
          log: [['19:02', 'Entrega', 'Carga entregada en Buenaventura']],
          steps: [
            { you: true, time: '19:04', text: 'cumplido-RM-4821.jpg', action: 'Subir la foto del cumplido', file: true },
            { time: '19:05', text: 'Leí el soporte: cumplido, remesa RM-4821, destino Buenaventura, recibido el 8 nov a las 19:02, 32.400 kg. Queda listo para tu revisión.', set: { status: 'Por revisar', tone: 'alert', eta: 'Por revisar' }, log: [['19:05', 'Lectura', 'Remesa RM-4821, 32.400 kg']] },
            { you: true, time: '19:20', text: 'Aprobado.', action: 'Aprobar el cumplido' },
            { time: '19:20', text: 'Cumplido aprobado por tu equipo.', set: { status: 'Cumplido aprobado', tone: 'ok', eta: 'Aprobado' }, log: [['19:20', 'Revisión', 'Cumplido aprobado']] },
          ],
        },
      ],
    },
    stagesLabel: 'Las tres etapas del viaje',
    stageWord: 'Etapa',
    tms: 'Sobre tu TMS, ERP y WMS, sin reemplazarlos.',
    tripLabel: 'El recorrido',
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
    chat: { out: 'Hola, Carlos. Tu viaje Bogotá → Buenaventura ya inició. Recuerda las indicaciones de descargue.', in: 'Recibido. Sigo hacia Buenaventura, sin novedades.' },
    gps: { title: 'Consulta satelital', every: 'Cada 15 min', last: 'Último control', ok: 'GPS vigente' },
    exception: { title: 'Novedades', rate: 'las puede resolver el agente directamente', next: 'Cita de descargue movida: aviso al cliente listo para revisión', tag: 'Revisar' },
    call: { title: 'Agente de voz', status: 'Estado reportado', statusValue: 'Sin novedad', eta: 'Llegada reportada', etaValue: 'En 40 min' },
    pod: { title: 'Cumplido leído', tag: 'Revisar', fields: [['Soporte', 'Cumplido'], ['Remesa', 'RM-4821'], ['Destino', 'Buenaventura'], ['Recibido', '8 nov · 19:02'], ['Peso', '32.400 kg']] },
    closed: 'Cerrado',
    log: [['05:30', 'WhatsApp', 'Indicaciones respondidas'], ['13:15', 'Satelital', 'GPS vigente'], ['18:20', 'Llamada', 'Sin novedad reportada'], ['19:02', 'Entrega', 'Cumplido recibido'], ['19:20', 'Revisión', 'Cumplido aprobado'], ['19:21', 'Factura', 'Factura emitida'], ['19:22', 'Cierre', 'Viaje cerrado en tu sistema']],
    decide: 'Tu equipo decide.',
    decideBody: 'Los agentes resuelven lo que pueden. Las personas revisan lo importante.',
    forLabel: 'Para quién es',
    forTitle: ['Para operaciones', 'que viven en la carretera.'],
    audiences: [
      { title: 'Transportadoras y operadores de carga', body: 'Sigue cada vehículo y cada conductor sin llenar el día de llamadas, y cierra viajes para cobrar y pagar antes.' },
      { title: 'Equipos de logística de generadores de carga', body: 'Sabe cómo va cada despacho, responde a tus clientes con contexto y recibe cada cumplido listo para revisar.' },
      { title: 'Operaciones de fulfillment y e-commerce', body: 'Coordina despachos, novedades y cumplidos entre aliados.' },
    ],
    roadLabel: 'Por qué CrossDock',
    roadTitle: ['Sabemos lo que pasa', 'en la carretera.'],
    roadBody: 'Nuestros fundadores han dirigido empresas de transporte de carga y de fulfillment de e-commerce en Colombia. CrossDock AI nace de ese día a día: las actualizaciones que no llegan, los documentos que van y vienen y las novedades que no dan espera.',
    tags: ['Transporte de carga', 'Fulfillment de e-commerce', 'Colombia'],
    principles: [
      { title: 'Las personas deciden.', body: 'Los agentes resuelven lo que pueden y preparan lo demás. Tu equipo revisa cuando hace falta.' },
      { title: 'Tus sistemas se quedan.', body: 'CrossDock trabaja sobre tu TMS, ERP y WMS.' },
      { title: 'Lo reportado, como reportado.', body: 'Lo que dice un conductor queda registrado como su reporte.' },
    ],
    demoTitle: ['Trae tu ruta', 'más difícil.'],
    demoBody: 'En 30 minutos revisamos cómo se coordina hoy esa ruta y cómo funcionaría con CrossDock AI.',
    ticket: { from: 'Origen', fromValue: 'Tu operación hoy', to: 'Destino', toValue: 'Una demo enfocada en tus viajes', length: 'Duración', lengthValue: '30 min', where: 'Lugar', whereValue: 'Google Meet', when: 'Cuándo', whenValue: 'Eliges en Google Calendar' },
    contact: '¿Prefieres escribirnos?',
  },
};

type Copy = (typeof copy)['en'];
type Stop = Copy['road']['stops'][number];

const ROUTE = 'M30 60 C 150 10, 250 110, 380 60 S 620 10, 730 60';

/* The app at work: the driver reports, the agent answers, the trip updates. data-step orders the CSS animation; the resting state is the final one. */
function HeroConsole({ t }: { t: Copy }) {
  const c = t.console;
  return (
    <figure className="rt-console" role="img" aria-label={c.label}>
      <div aria-hidden="true">
        <div className="rt-console-bar"><i /><i /><i /><span>app.cross-dock.ai · {c.window}</span></div>
        <div className="rt-console-body">
          <div className="rt-console-trip">
            <div className="rt-console-head">
              <strong>{t.route}</strong>
              <span className="rt-swap"><b className="rt-pill rt-pill-ok">{c.status[0]}</b><b className="rt-pill rt-pill-alert" data-step="3">{c.status[1]}</b></span>
            </div>
            <div className="rt-console-map">
              <svg viewBox="0 0 760 120" fill="none">
                <path d={ROUTE} className="rt-road-base" />
                <path d={ROUTE} className="rt-road-line" pathLength={1} />
                <path d={ROUTE} className="rt-road-dash" />
                {[30, 380, 730].map(x => <g key={x}><circle cx={x} cy={60} r="13" className={x === 380 ? 'rt-stop rt-stop-alert' : 'rt-stop'} /><circle cx={x} cy={60} r="4.5" className="rt-stop-core" /></g>)}
                <g className="rt-truck"><rect x="-17" y="-17" width="34" height="34" rx="8" /><path d="M-9 -9h6v6h-6zm12 0h6v6h-6zm-12 12h6v6h-6zm12 0h6v6h-6z" className="rt-truck-mark" /></g>
              </svg>
              <p className="rt-console-places">{c.places.map(place => <span key={place}>{place}</span>)}</p>
            </div>
            <dl className="rt-console-facts">
              {c.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              <div><dt>{c.etaLabel}</dt><dd><s>{c.eta[0]}</s> <span data-step="4">{c.eta[1]}</span></dd></div>
            </dl>
            <ol className="rt-console-log">
              {c.log.map(([time, source, note], i) => <li key={source} data-step={i ? 4 + i : undefined}><span>{time}</span><b>{source}</b><em>{note}</em></li>)}
            </ol>
          </div>
          <div className="rt-console-chat">
            <p className="rt-console-chat-head"><Icon name="message" />{c.chat}</p>
            <p className="rt-msg rt-msg-driver" data-step="1">{c.driver[0]}<span>{c.driver[1]}</span></p>
            <p className="rt-msg rt-msg-agent" data-step="2">{c.agent[0]}<span>{c.agent[1]}</span><i className="rt-typing"><i /><i /><i /></i></p>
            <p className="rt-console-by"><Mark />{c.by}</p>
          </div>
        </div>
      </div>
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
      <ProtoHeader locale={locale} links={navLinks[locale]} demoHref={demoHref} />
      <main id="main">
        <section className="rt-hero" aria-labelledby="rt-hero-title">
          <div className="dx-wrap rt-hero-inner">
            <div className="rt-hero-copy">
              <h1 id="rt-hero-title">{t.title}</h1>
              <p className="rt-lead">{t.lead}</p>
              <div className="rt-actions">
                <a className="dx-btn rt-btn" href={`#${t.live.id}`}>{t.tryLive}<Arrow /></a>
                <a className="dx-link" href={demoHref}>{t.primary}</a>
              </div>
            </div>
            <HeroConsole t={t} />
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

        <section className="rt-vs" id="sin-con" aria-labelledby="rt-vs-title">
          <div className="dx-wrap">
            <p className="rt-kicker">{t.vs.label}</p>
            <h2 id="rt-vs-title">{t.vs.title[0]}<br /><span>{t.vs.title[1]}</span></h2>
            <div className="rt-vs-grid">
              <div className="rt-vs-card rt-vs-without">
                <h3 className="rt-vs-head"><Icon name="alert" />{t.vs.without.title}</h3>
                <ol>{t.vs.without.rows.map(([time, note]) => <li key={time}><span>{time}</span><p>{note}</p></li>)}</ol>
                <p className="rt-vs-foot">{t.vs.without.foot}</p>
              </div>
              <div className="rt-vs-card rt-vs-with">
                <h3 className="rt-vs-head"><Mark />{t.vs.with.title}</h3>
                <ol>{t.vs.with.rows.map(([time, source, note], i) => <li key={time} className={i === t.vs.with.rows.length - 1 ? 'is-key' : undefined}><span>{time}</span><p><b>{source}</b>{note}</p></li>)}</ol>
                <p className="rt-vs-foot">{t.vs.with.foot}</p>
              </div>
            </div>
          </div>
        </section>

        <LiveDemo t={t.live as LiveCopy} route={t.route} places={t.console.places} facts={t.console.facts} href={demoHref} />

        <section className="rt-trip" id="trip" aria-labelledby="rt-trip-title">
          <div className="dx-wrap">
            <p className="rt-kicker">{t.tripLabel}</p>
            <h2 id="rt-trip-title">{t.tripTitle[0]}<br /><span>{t.tripTitle[1]}</span></h2>
            <div className="rt-flow">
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
            </div>
          </div>
        </section>

        <section className="rt-after" id={t.after.id} aria-labelledby="rt-after-title">
          <div className="dx-wrap">
            <p className="rt-stage-title">{t.stageWord} 3 · {t.after.label}</p>
            <h2 id="rt-after-title">{t.after.title}</h2>
            <p className="rt-after-lead">{t.after.lead}</p>
            <ol className="rt-chain">{t.after.chain.map(step => <li key={step}>{step}</li>)}</ol>
            <div className="rt-flow">
              <ol className="rt-stops" start={afterStart}>
                {t.after.stops.map((stop, i) => <StopRow key={stop.name} stop={stop} n={afterStart + i} t={t} Title="h3" />)}
                <li className="rt-stop-row rt-stop-end">
                  <span className="rt-stop-marker" aria-hidden="true"><Mark /></span>
                  <div className="rt-stop-copy"><h3>{t.decide}</h3><p>{t.decideBody}</p></div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="rt-for" id="for-who" aria-labelledby="rt-for-title">
          <div className="dx-wrap">
            <p className="rt-kicker">{t.forLabel}</p>
            <h2 id="rt-for-title">{t.forTitle[0]}<br />{t.forTitle[1]}</h2>
            <ul className="rt-audiences">
              {t.audiences.map((audience, index) => (
                <li key={audience.title}>
                  <svg viewBox="0 0 120 40" aria-hidden="true" className="rt-glyph"><path d={['M4 30 C 30 30, 40 10, 64 10 S 100 26, 116 10', 'M4 20 H 48 C 60 20, 60 32, 72 32 H 116', 'M4 10 C 24 10, 30 30, 52 30 S 80 10, 116 30'][index]} /><circle cx="4" cy={[30, 20, 10][index]} r="4" /><circle cx="116" cy={[10, 32, 30][index]} r="4" /></svg>
                  <h3>{audience.title}</h3>
                  <p>{audience.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rt-road" id="road" aria-labelledby="rt-road-title">
          <div className="dx-wrap rt-road-inner">
            <div>
              <p className="rt-kicker rt-kicker-light">{t.roadLabel}</p>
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
                <a className="dx-btn rt-btn" href={demoHref}>{t.primary}<Arrow /></a>
              </div>
              <div className="rt-ticket-stub" aria-hidden="true"><Mark /><span>cross-dock.ai</span></div>
            </div>
          </div>
        </section>
      </main>
      <ProtoFooter locale={locale} demoHref={demoHref} />
    </div>
  );
}
