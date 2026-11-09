# Skills del proyecto: origen y uso

`crossdock-design` es la skill propia y manda sobre identidad, tokens, tono y componentes. Las demás la complementan. Se revisaron a mano antes de copiarlas; ninguna se instaló con un script remoto.

| Skill | Origen | Commit fijado | Licencia | Para qué la usamos |
|---|---|---|---|---|
| `crossdock-design` | Propia (este repo) | — | — | Identidad, tokens, voz bilingüe, componentes de la casa. Fuente de verdad. |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | `2c5958e` (2026-11-06; skill actualizada 2026-09-03) | Apache-2.0 (`LICENSE.txt`) | Dirección de arte, evitar resultados genéricos, proceso plan → revisión → construcción → crítica con capturas. |
| `webapp-testing` | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | `2c5958e` | Apache-2.0 (`LICENSE.txt`) | Verificar idiomas, navegación, enlaces de reserva y capturas comparables con Playwright. |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) + reglas de [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | skill `1a2c79d`; reglas `434b7f9` (2026-10-05) | MIT (`LICENSE`) | Auditoría de accesibilidad, foco, movimiento, tipografía, i18n y anti-patrones. |
| `vercel-react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | `1a2c79d` | MIT (declarada en `SKILL.md` y en el README del repo) | Rendimiento al implementar: hidratación sin parpadeo, terceros diferidos (calendario), SVG animado, bundle. |

## Cambios locales

- `web-design-guidelines`: la versión original descarga sus reglas de GitHub en cada uso. Aquí lee `guidelines.md`, una copia revisada y fijada, para no ejecutar instrucciones remotas que cambien sin revisión. También anula la regla "Title Case" porque CrossDock usa mayúscula inicial.
- Las demás se copiaron sin cambios.

## Conflictos con `crossdock-design` (se resuelven a favor de la marca)

- `frontend-design` señala como rasgos genéricos las etiquetas en MAYÚSCULAS mono, los números 01/02/03 sin secuencia real, la flecha en cada botón y "fondo casi negro con un acento verde ácido". El sitio actual usa los cuatro. No se cambian por defecto: las propuestas de rediseño explican dónde conviene reducirlos y lo presentan como opción.
- `web-design-guidelines` pide Title Case; la marca usa mayúscula inicial en ambos idiomas.
- `vercel-react-best-practices` incluye reglas pensadas para Vercel (`after()`, SWR, caché del servidor). El sitio vive en Hostinger como Next.js standalone y casi todo es estático: esas reglas no aplican.

## Notas de uso en esta máquina

- `webapp-testing` asume Playwright para Python, que no está instalado. Playwright para Node funciona con el Chrome del sistema (`chromium.launch({ channel: 'chrome' })`). El script `scripts/with_server.py` se revisó: solo arranca servidores con el comando que se le pasa y espera el puerto.

## Evaluadas y descartadas

- `deploy-to-vercel`, `vercel-cli-with-tokens`, `vercel-optimize`: el sitio se aloja en Hostinger; no migramos de proveedor.
- `writing-guidelines` (Vercel): también descarga reglas remotas, y la voz bilingüe ya está en `crossdock-design`.
- `react-view-transitions`: no hace falta para un sitio de marketing de pocas páginas; añadiría movimiento y complejidad.
- `theme-factory`, `brand-guidelines`, `web-artifacts-builder`, `canvas-design` (Anthropic): temas genéricos o marca de Anthropic; chocan con una identidad propia.
