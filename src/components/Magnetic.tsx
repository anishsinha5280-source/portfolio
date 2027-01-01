import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.24, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-7, Math.min(7, dx * strength));
    const clampedY = Math.max(-6, Math.min(6, dy * strength));
    gsap.to(el.firstElementChild, {
      x: clampedX,
      y: clampedY,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el?.firstElementChild) return;
    gsap.to(el.firstElementChild, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    });
  };

  return (
    <div
      ref={ref}
      className={`magnetic-slot ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </div>
  );
}
