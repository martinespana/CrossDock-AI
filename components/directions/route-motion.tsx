'use client';
import { useEffect, useRef, type ReactNode } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A trip timeline that reacts to scroll: a truck rides the dashed line and each stop
 * lights up once it has been reached. Without JavaScript, or with reduced motion,
 * the timeline renders statically and every stop stays fully visible.
 */
export function ScrollFlow({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const flow = ref.current;
    if (!flow) return;
    const rows = Array.from(flow.querySelectorAll<HTMLElement>('.rt-stop-row'));
    if (reducedMotion()) { rows.forEach(row => row.classList.add('is-seen')); return; }
    flow.dataset.live = 'true';
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-seen'); seen.unobserve(entry.target); }
    }, { rootMargin: '0px 0px -30% 0px' });
    rows.forEach(row => seen.observe(row));
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = flow.getBoundingClientRect();
      const progress = (window.innerHeight * 0.55 - box.top) / box.height;
      flow.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      seen.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div ref={ref} className={className}><span className="rt-flow-truck" aria-hidden="true" />{children}</div>;
}
