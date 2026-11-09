# CrossDock AI Design System

**CrossDock AI** — *Booked to paid. / Del cargue al cobro.*

CrossDock AI pone agentes de IA a trabajar en cada viaje: le recuerda la cita de cargue al conductor, sigue el viaje por satelital, WhatsApp y llamadas, lee los cumplidos y puede dejar el viaje facturado y cerrado en el sistema. Las personas revisan lo importante.

**Producto/superficie:** sitio Next.js 16 (App Router, standalone en Hostinger), bilingüe `/` (EN) y `/es/` (ES). Páginas: inicio, demo (`/demo/`), privacidad y laboratorio de marca (`/brand/`).

**Audiencia:** gerentes de operaciones, transporte y comercio electrónico B2B.

**Libro de marca completo:** https://claude.ai/artifact/8abSdUQNoJhCKiD3QTCUKF

**Fuente de verdad** (lee estos archivos antes de diseñar):
- `components/directions/direction-route.tsx`: la página de inicio, con estructura y textos finales.
- `components/directions/styles/route.css` y `route-tones.css`: estilos y colores `--rt-*` de producción.
- `components/directions/styles/route-demo.css`: pantalla de demo en índigo.
- `components/directions/proto-header.tsx`, `proto-chrome.tsx`: encabezado y pie de página.
- `components/landing.tsx`, `app/globals.css` y `lib/palettes.ts` son del diseño anterior: ya no se muestran en inicio. No los uses como referencia visual.

## Principios de diseño

1. **Un viaje como hilo.** La narrativa y el arte siguen una ruta con tres etapas: antes del viaje, en la carretera y después de la entrega.
2. **Un solo acento.** Índigo y papel hacen el trabajo; el amarillo marca la acción y la ruta. Proporción en inicio: 49 % claros, 44 % índigo, 7 % amarillo.
3. **Mostrar el producto en acción.** Tarjetas con conversaciones, consultas, cumplidos y registros, en lugar de adjetivos.
4. **Las personas deciden.** Los agentes resuelven lo que pueden y preparan lo demás. Tu equipo revisa lo importante.

## CONTENT FUNDAMENTALS

- **Idiomas:** cada texto existe en EN y ES. Español colombiano, tuteo. Adapta, no traduzcas literal.
- **Frases cortas y declarativas, con punto final**, incluso en títulos.
- **Títulos en dos líneas cuando se pueda:** afirmación y consecuencia. La segunda puede ir en `--rt-heading-soft`.
- **Antetítulos:** clase `.rt-kicker`, en Geist con punto amarillo. El mono en mayúsculas queda solo en la pantalla de demo.
- **Botones = verbo + objeto, con flecha.** El principal es "Book a demo" / "Agendar una demo".
- **Vocabulario:** cumplido / proof of delivery, novedad / exception, cita de cargue / loading appointment, envío y viaje / shipment and trip, satelital / satellite GPS.
- **Se puede decir:** la transportadora asigna la cita y CrossDock se la recuerda al conductor y le hace seguimiento; el agente puede resolver el 70% de las novedades; CrossDock lee e interpreta los cumplidos y el equipo revisa; CrossDock puede facturar y dejar el viaje cerrado, lo que agiliza el cobro y el pago.
- **No se dice:** que CrossDock agenda la cita o paga al transportador; "early stage", "coming soon", listas de espera; clientes, cifras o certificaciones que no existan.
- **Sin emojis ni signos de exclamación.** Los viajes de ejemplo no llevan letreros de "ilustrativo" y nunca nombran clientes reales.

## VISUAL FOUNDATIONS

- **Colores:** índigo `--rt-surface #1C2A58`, noche `--rt-night #18244C`, amarillo `--rt-signal #F6D364`, tinta `--rt-ink #111932`, papel `--rt-paper #F7F8FB`, crema `--rt-on-surface #F7F5EE`. Nunca texto amarillo sobre claros (1.4:1). Sobre amarillo, texto `--rt-on-signal`.
- **Tipografía:** Geist variable, local. Inicio `clamp(56px, 8vw, 124px)` / 720 / `-.07em` / .92. Sección `clamp(34px, 4.2vw, 62px)` / 680 / `-.055em`. Momento `clamp(22px, 2.2vw, 30px)` / 650 / `-.04em`. Entradilla 20px; cuerpo 16px; tarjetas 14px. Mínimo 12px.
- **Fondos:** planos, alternando `--rt-paper`, `--rt-band`, `--rt-surface` y `--rt-night`.
- **La ruta:** línea `--rt-road` con borde `--rt-road-casing` y punteado `--rt-road-dash`; paradas en círculo y vehículo en cuadrado amarillo redondeado.
- **Bordes y radios:** tarjetas con 1.5px `--rt-ink` y 10px; botones 6px; tarjetas grandes 12px; tiquete 16px; píldoras 20px.
- **Sombras:** solo planas: `5px 5px 0 #101A3B` y `10px 10px 0 #111932`.
- **Animación:** la ruta se dibuja al cargar y el vehículo avanza despacio. Todo se apaga con `prefers-reduced-motion`.
- **Layout:** contenedor `min(1280px, 100% - 64px)`; en móvil `100% - 32px`. Secciones 104-120px en escritorio y 72px en móvil.
- **Imaginería:** sin fotos genéricas. El arte es el `Mark`, la ruta y las tarjetas de producto.

## ICONOGRAPHY

- **Sistema propio** en `components/icons.tsx`: `Arrow`, `Mark` e `Icon name=…` (`mail`, `message`, `location`, `system`, `grid`, `file`, `check`, `alert`, `clock`, `link`, `phone`, `signal`, `route`, `team`). Grilla 24px, trazo 1.4px, `currentColor`.
- **Logo:** wordmark `cross-dock.ai` en minúsculas (21px / 630 / `-.05em`) con el `Mark`. App icon: `assets/logos/app-icon.svg` (mark amarillo sobre índigo).

## Índice

| Ruta | Contenido |
|---|---|
| `styles.css` | Entrada para prototipos (solo `@import`s) |
| `tokens/` | `colors.css` (`--rt-*` y alias), `typography.css`, `spacing.css`, `effects.css`, `fonts.css` |
| `guidelines/*.card.html` | Especímenes de color, tipografía y marca |
| `assets/logos/`, `assets/fonts/` | App icon SVG, Geist woff2 (+ licencia OFL), `og-reference.png` |
| `NUEVA-PAGINA.md` | Checklist para crear una página de producción |

## Caveats

- `components/crossdock-ui.css` y `components/*/<Name>.prompt.md` documentan las clases del diseño anterior. Sirven para estructura, no para estilo. Si algo difiere, manda `components/directions/`.
- `typography.css` y las tarjetas de tipografía conservan la escala anterior. Para titulares usa los valores de esta guía.
