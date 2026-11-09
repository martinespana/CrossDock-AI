import type { Metadata } from 'next';
import { Arrow, Mark } from '@/components/icons';
import '@/components/directions/styles/compare.css';

export const metadata: Metadata = {
  title: 'CrossDock AI — Tres direcciones visuales',
  description: 'Comparación interna de tres direcciones de rediseño para CrossDock AI.',
  alternates: { canonical: '/brand/directions/' },
  robots: { index: false, follow: false },
};

const directions = [
  {
    letter: 'A', slug: 'tower', name: 'Torre de control', thesis: 'Una empresa de infraestructura: sólida, editorial y estructurada.',
    swatches: ['#F4F5F7', '#0F1A2B', '#2F5BFF'],
    how: [
      ['Hero', 'Conserva la frase de categoría a gran escala y suma tres garantías verificables.'],
      ['Producto', 'Modelo operativo por capas: señales, agentes con revisión humana y sistemas de registro.'],
      ['Casos de uso', 'Tabla comparativa: lo que llega, lo que prepara CrossDock y lo que decide tu equipo.'],
      ['Confianza', 'Cuatro principios de operación, incluido “reportado no es verificado”, y correo de contacto.'],
      ['Demo', 'Bloque oscuro con agenda de 30 minutos y los tres pasos reales de Google Calendar.'],
    ],
    pros: ['La más segura para compradores empresariales y equipos de TI.', 'Reutiliza la frase y la estructura actual: menor riesgo de SEO.', 'Esfuerzo moderado; casi todo es tipografía y grilla.'],
    cons: ['El azul es común en software B2B; se diferencia menos.', 'Explica el producto de forma abstracta, sin mostrarlo en acción.', 'No conecta con el amarillo de tus otras marcas.'],
    effort: '3 a 4 días de implementación y control de calidad.',
  },
  {
    letter: 'B', slug: 'route', name: 'Ruta índigo', thesis: 'Movimiento y coordinación: un viaje de punta a punta como hilo de toda la página.',
    swatches: ['#1C2A58', '#F6D364', '#F7F8FB'],
    how: [
      ['Hero', 'Superficie índigo con un mapa esquemático animado y tres eventos del viaje.'],
      ['Producto', 'Siete momentos en tres etapas, de la cita de cargue a la factura y el cierre, cada uno con su interfaz ilustrativa.'],
      ['Casos de uso', 'Por tipo de operación: transportadoras, generadores de carga y fulfillment.'],
      ['Confianza', 'Banda carbón “Sabemos lo que pasa en la carretera” con la historia de los fundadores.'],
      ['Demo', '“Trae tu ruta más difícil” con un tiquete de despacho: 30 min, Google Meet y Google Calendar.'],
    ],
    pros: ['La más memorable y distinta frente a la categoría.', 'Mantiene el amarillo de tus otras marcas como acento.', 'Cuenta el valor con una historia que cualquier operador reconoce.'],
    cons: ['Azul y amarillo es una combinación frecuente; la ruta y la tipografía deben sostener la diferencia.', 'Más arte y movimiento que mantener (mapa, animación, variantes móviles).', 'El amarillo exacto debe coincidir con tus marcas; falta el código.'],
    effort: '5 a 7 días, incluida la calibración del amarillo y las imágenes para redes.',
  },
  {
    letter: 'C', slug: 'desk', name: 'Mesa de operaciones', thesis: 'El producto como protagonista: una consola que muestra cómo se resuelve un viaje.',
    swatches: ['#F6F6F3', '#1B1D1A', '#C5EE9C'],
    how: [
      ['Hero', 'Titular corto y, debajo, una consola interactiva que se recorre en cinco pasos.'],
      ['Producto', 'Carriles “minuto a minuto”: qué hacen los canales, los agentes y tu equipo.'],
      ['Casos de uso', 'Pestañas accesibles con teclado: seguimiento, novedades y documentos de entrega.'],
      ['Confianza', '“La IA prepara. Tu equipo decide.” más herramientas compatibles y origen de los fundadores.'],
      ['Demo', '“Trae un viaje real a la demo” con los tres pasos reales del formulario de Google.'],
    ],
    pros: ['Demuestra que el producto existe y cómo trabaja: la más creíble.', 'Evoluciona la identidad actual; funciona en lima o en amarillo.', 'Cuando haya capturas reales, la consola se reemplaza sin rediseñar.'],
    cons: ['La interfaz es ilustrativa hasta tener capturas reales de la plataforma.', 'Más JavaScript en el hero (pequeño, pero requiere pruebas de accesibilidad).', 'Menos espectacular que B en una primera impresión.'],
    effort: '4 a 6 días, más el reemplazo por capturas reales cuando existan.',
    variant: { label: 'Ver C con acento amarillo', query: '?palette=yellow' },
  },
];

export default function DirectionsCompare() {
  return (
    <main id="main" className="cmp">
      <header className="cmp-header">
        <a href="/es/" className="cmp-wordmark"><Mark />cross-dock.ai</a>
        <nav aria-label="Revisión"><a href="/brand/">Paletas</a><a href="/es/">Sitio actual</a></nav>
      </header>
      <section className="cmp-intro">
        <p className="cmp-kicker">Rediseño · revisión interna · no publicado</p>
        <h1>Tres direcciones para CrossDock AI.</h1>
        <p>Las tres conservan lo que funciona hoy: inglés y español, “Agendar una demo” hacia la reserva real en Google Calendar y privacidad. Cambian la composición, la narrativa, la jerarquía y la forma de presentar el producto.</p>
        <p className="cmp-note">Las interfaces de producto son recreaciones ilustrativas basadas en los guiones de tus videos del 27 de octubre. No hay clientes, cifras ni certificaciones inventadas. Confirma antes de publicar que las llamadas con agente de voz y WhatsApp con IA pueden describirse como capacidades disponibles.</p>
      </section>
      <div className="cmp-grid">
        {directions.map(direction => (
          <article className="cmp-card" key={direction.slug} aria-labelledby={`cmp-${direction.slug}`}>
            <div className="cmp-card-top">
              <span className="cmp-letter" aria-hidden="true">{direction.letter}</span>
              <div className="cmp-swatches" aria-label="Colores principales">{direction.swatches.map(color => <span key={color}><i style={{ background: color }} />{color}</span>)}</div>
            </div>
            <h2 id={`cmp-${direction.slug}`}>{direction.letter}. {direction.name}</h2>
            <p className="cmp-thesis">{direction.thesis}</p>
            <div className="cmp-links">
              <a className="cmp-button" href={`/es/directions/${direction.slug}/`}>Ver en español <Arrow /></a>
              <a href={`/directions/${direction.slug}/`} lang="en">English preview</a>
              {direction.variant ? <a href={`/es/directions/${direction.slug}/${direction.variant.query}`}>{direction.variant.label}</a> : null}
            </div>
            <dl className="cmp-how">{direction.how.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
            <div className="cmp-proscons">
              <div><h3>Ventajas</h3><ul>{direction.pros.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>Limitaciones</h3><ul>{direction.cons.map(item => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <p className="cmp-effort"><strong>Esfuerzo estimado:</strong> {direction.effort}</p>
          </article>
        ))}
      </div>
      <section className="cmp-reco" aria-labelledby="cmp-reco-title">
        <h2 id="cmp-reco-title">Elegida: B, Ruta índigo.</h2>
        <p>Es la base sobre la que seguimos iterando: el diseño de B con superficie índigo y el amarillo como acento. La pantalla de demo de esta dirección ya usa los mismos colores.</p>
      </section>
      <footer className="cmp-footer"><p>Página de revisión sin indexar. Los enlaces “Agendar una demo” de los prototipos llevan a la página de demo real; no se crearon reservas de prueba.</p></footer>
    </main>
  );
}
