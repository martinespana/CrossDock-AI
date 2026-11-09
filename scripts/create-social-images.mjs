// Run with @napi-rs/canvas available through the project or NODE_PATH.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { createCanvas, GlobalFonts, Path2D } = require('@napi-rs/canvas');
const fontPath = fileURLToPath(new URL('../public/fonts/geist-latin.woff2', import.meta.url));
const registered = GlobalFonts.registerFromPath(fontPath, 'CrossDock Geist');
const family = registered ? 'CrossDock Geist' : 'Arial';

const INDIGO = '#1c2a58', YELLOW = '#f6d364', CREAM = '#f7f5ee', MUTED = '#c1cbdf', CASING = '#2c3b6c', INK = '#111932';
const ROUTE = 'M-20 548 C 150 512, 240 548, 300 532 C 480 486, 560 476, 640 486 C 800 506, 880 546, 980 512 C 1060 484, 1150 474, 1230 444';
const STOPS = [[300, 532], [640, 486], [980, 512]];

const variants = [
  { file: 'og.png', heading: ['Booked', 'to paid.'], subtitle: 'AI agents for logistics operations.', stops: ['Loading appointment', 'On the road', 'Invoice and close'] },
  { file: 'og-es.png', heading: ['Del cargue', 'al cobro.'], subtitle: 'Agentes de IA para operaciones logísticas.', stops: ['Cita de cargue', 'En ruta', 'Cumplido y factura'] },
];

const text = (ctx, value, x, y, font, color, spacing = '0px', align = 'left') => {
  ctx.font = font; ctx.fillStyle = color; ctx.letterSpacing = spacing; ctx.textAlign = align; ctx.fillText(value, x, y);
};

for (const variant of variants) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = INDIGO;
  ctx.fillRect(0, 0, 1200, 630);

  // Logo: same geometry as Mark in components/icons.tsx, on a 40-unit grid.
  ctx.save();
  ctx.translate(58, 42);
  ctx.scale(1.05, 1.05);
  ctx.fillStyle = YELLOW;
  ctx.fill(new Path2D('M7 7h9v9H7zm17 0h9v9h-9zM7 24h9v9H7zm17 0h9v9h-9z'));
  ctx.strokeStyle = YELLOW;
  ctx.lineWidth = 4;
  ctx.stroke(new Path2D('m12 12 16 16M28 12 12 28'));
  ctx.restore();
  text(ctx, 'cross-dock.ai', 112, 76, `600 32px "${family}"`, CREAM, '-1.6px');

  variant.heading.forEach((line, index) => text(ctx, line, 60, 222 + index * 122, `700 134px "${family}"`, CREAM, '-9px'));
  text(ctx, variant.subtitle, 64, 420, `400 30px "${family}"`, MUTED, '-.4px');

  const route = new Path2D(ROUTE);
  ctx.lineCap = 'round';
  ctx.strokeStyle = CASING; ctx.lineWidth = 28; ctx.stroke(route);
  ctx.strokeStyle = YELLOW; ctx.lineWidth = 12; ctx.stroke(route);
  ctx.strokeStyle = INDIGO; ctx.lineWidth = 2; ctx.setLineDash([12, 14]); ctx.stroke(route); ctx.setLineDash([]);

  STOPS.forEach(([x, y], index) => {
    if (index === 1) {
      ctx.fillStyle = YELLOW;
      ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 8); ctx.fill();
      ctx.fillStyle = INK;
      for (const [dx, dy] of [[-9, -9], [3, -9], [-9, 3], [3, 3]]) ctx.fillRect(x + dx, y + dy, 6, 6);
    } else {
      ctx.fillStyle = INDIGO; ctx.strokeStyle = YELLOW; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = YELLOW;
      ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill();
    }
    text(ctx, variant.stops[index], x, y + 54, `600 24px "${family}"`, CREAM, '-.5px', 'center');
  });

  await writeFile(new URL(`../public/${variant.file}`, import.meta.url), canvas.toBuffer('image/png'));
  process.stdout.write(`Created public/${variant.file} (1200 × 630)\n`);
}
