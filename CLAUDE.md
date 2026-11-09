@AGENTS.md

## Diseño

Para cualquier página, sección o mock nuevo, usa la skill `crossdock-design` (`.claude/skills/crossdock-design/`). La página publicada (`components/directions/direction-route.tsx` + `components/directions/styles/route.css` y `route-tones.css`) es la referencia visual.

Skills complementarias (origen, licencia y conflictos en `.claude/skills/SOURCES.md`):
- `frontend-design`: dirección de arte y crítica visual. Si choca con `crossdock-design`, manda `crossdock-design`.
- `web-design-guidelines`: auditoría de accesibilidad y UI con reglas fijadas localmente.
- `webapp-testing`: verificación con Playwright (idiomas, navegación, enlace de reserva, capturas).
- `vercel-react-best-practices`: rendimiento al implementar componentes cliente.

Reserva de demos: Google Calendar (`siteConfig.demoBookingUrl` en `lib/config.ts`). `components/lead-form.tsx` y `lib/demo-request.ts` son código antiguo sin uso; no forman parte del flujo activo.
