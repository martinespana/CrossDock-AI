'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Carlos, the driver. Inline SVG, CSS animation and a little state: the eyes follow the pointer,
 * he blinks and waves, and clicking him gets a short reply. Decorative; the button only adds the replies.
 * With reduced motion he stays still and still answers.
 */
export function Carlos({ label, lines }: { label: string; lines: string[] }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = el.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height * 0.5);
        const length = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, length / 260);
        el.style.setProperty('--ex', `${((dx / length) * 3.4 * reach).toFixed(2)}px`);
        el.style.setProperty('--ey', `${((dy / length) * 3 * reach).toFixed(2)}px`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { if (frame) cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); };
  }, []);
  const talking = count > 0;
  return (
    <button ref={ref} type="button" className={`carlos${talking ? ' is-talking' : ''}`} onClick={() => setCount(value => value + 1)} aria-label={label}>
      <svg viewBox="0 0 260 210" aria-hidden="true" focusable="false">
        <rect x="8" y="8" width="244" height="194" rx="26" className="carlos-frame" />
        <rect x="22" y="22" width="216" height="166" rx="14" className="carlos-sky" />
        <g className="carlos-clouds"><ellipse cx="60" cy="52" rx="22" ry="8" /><ellipse cx="76" cy="46" rx="14" ry="8" /><ellipse cx="196" cy="70" rx="20" ry="7" /></g>
        <path d="M22 168h216v20a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14z" className="carlos-dash" />
        <path d="M58 170c0-34 30-44 72-44s72 10 72 44z" className="carlos-shirt" />
        <path d="M112 128l18 18 18-18" className="carlos-collar" />
        <circle cx="90" cy="102" r="8" className="carlos-skin" />
        <circle cx="170" cy="102" r="8" className="carlos-skin" />
        <circle cx="130" cy="100" r="40" className="carlos-skin" />
        <path d="M91 82c0-32 78-32 78 0z" className="carlos-cap" />
        <path d="M88 83h104c4 0 4 7 0 7H88z" className="carlos-cap" />
        <circle cx="130" cy="62" r="5" className="carlos-cap-dot" />
        <g className="carlos-eyes">
          <g className="carlos-eye"><circle cx="113" cy="110" r="9" className="carlos-white" /><circle cx="113" cy="110" r="4.5" className="carlos-pupil" /></g>
          <g className="carlos-eye"><circle cx="147" cy="110" r="9" className="carlos-white" /><circle cx="147" cy="110" r="4.5" className="carlos-pupil" /></g>
        </g>
        <path d="M104 99q9-6 18 0M138 99q9-6 18 0" className="carlos-brow" />
        <path d="M117 128q13 10 26 0" className="carlos-mouth carlos-smile" />
        <path d="M117 127q13 17 26 0z" className="carlos-mouth-open" />
        <g className="carlos-arm">
          <path d="M196 170c14-8 24-26 26-48" className="carlos-sleeve" />
          <circle cx="222" cy="116" r="11" className="carlos-skin" />
        </g>
      </svg>
      {talking ? <span key={count} className="carlos-bubble" role="status">{lines[(count - 1) % lines.length]}</span> : null}
    </button>
  );
}
