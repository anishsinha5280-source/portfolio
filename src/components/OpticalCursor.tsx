import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function OpticalCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(mqPointer.matches && !mqMotion.matches);
    sync();
    mqPointer.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    return () => {
      mqPointer.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    let revealed = false;
    let lastX = -100;
    let lastY = -100;

    const updateFromPoint = (clientX: number, clientY: number, el?: Element | null) => {
      const target = (el ?? document.elementFromPoint(clientX, clientY)) as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        setLabel(labelled.dataset.cursor || null);
        ring.classList.add('is-active');
        ring.classList.remove('is-hover');
      } else if (target?.closest('a, button, [role="button"]')) {
        setLabel(null);
        ring.classList.add('is-hover');
        ring.classList.remove('is-active');
      } else {
        setLabel(null);
        ring.classList.remove('is-active', 'is-hover');
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!revealed) {
        revealed = true;
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
      updateFromPoint(e.clientX, e.clientY, e.target as Element | null);
    };

    const onScroll = () => {
      if (!revealed || lastX < 0) return;
      updateFromPoint(lastX, lastY);
    };

    const onLeave = () => {
      ring.classList.remove('is-visible');
      dot.classList.remove('is-visible');
      revealed = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className="optical-cursor-ring">
        {label && <span className="optical-cursor-label">{label}</span>}
      </div>
      <div ref={dotRef} className="optical-cursor-dot" />
    </div>
  );
}
