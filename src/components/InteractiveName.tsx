import { useEffect, useRef } from 'react';

interface InteractiveNameProps {
  firstLine: string;
  accentLine: string;
}

interface GlyphState {
  x: number;
  y: number;
  r: number;
  s: number;
  vx: number;
  vy: number;
  vr: number;
  vs: number;
  heat: number;
}

export function InteractiveName({ firstLine, accentLine }: InteractiveNameProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  const line1Chars = Array.from(firstLine);
  const line2Chars = Array.from(accentLine);
  const totalCount = line1Chars.length + line2Chars.length;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const states: GlyphState[] = Array.from({ length: totalCount }, () => ({
      x: 0,
      y: 0,
      r: 0,
      s: 1,
      vx: 0,
      vy: 0,
      vr: 0,
      vs: 0,
      heat: 0,
    }));

    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = -9999;
      pointerRef.current.y = -9999;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    let rafId = 0;
    const radius = 195;

    const tick = () => {
      const ptr = pointerRef.current;

      for (let i = 0; i < totalCount; i++) {
        const el = glyphRefs.current[i];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;

        let targetX = 0;
        let targetY = 0;
        let targetR = 0;
        let targetS = 1;
        let targetHeat = 0;

        if (ptr.active) {
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius) {
            const power = 1 - dist / radius;
            const eased = power * power * (3 - 2 * power);
            const angle = Math.atan2(dy, dx);

            // Magnetic tactile deflection + buoyant lift + optical tilt
            targetX = Math.cos(angle) * eased * 14;
            targetY = Math.sin(angle) * eased * 12 - eased * 18;
            targetR = Math.max(-14, Math.min(14, (dx / radius) * eased * -22));
            targetS = 1 + eased * 0.22;
            targetHeat = eased;
          }
        }

        const st = states[i];
        const stiffness = 0.14;
        const damping = 0.72;

        st.vx = (st.vx + (targetX - st.x) * stiffness) * damping;
        st.vy = (st.vy + (targetY - st.y) * stiffness) * damping;
        st.vr = (st.vr + (targetR - st.r) * stiffness) * damping;
        st.vs = (st.vs + (targetS - st.s) * stiffness) * damping;

        st.x += st.vx;
        st.y += st.vy;
        st.r += st.vr;
        st.s += st.vs;
        st.heat += (targetHeat - st.heat) * 0.16;

        const isIdle =
          Math.abs(st.x) < 0.04 &&
          Math.abs(st.y) < 0.04 &&
          Math.abs(st.r) < 0.04 &&
          Math.abs(st.s - 1) < 0.002 &&
          st.heat < 0.01;

        if (isIdle) {
          el.style.transform = '';
          el.style.color = '';
          el.style.textShadow = '';
          el.style.zIndex = '';
        } else {
          el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.r.toFixed(2)}deg) scale(${st.s.toFixed(3)})`;
          el.style.zIndex = String(Math.round(st.heat * 10));
          const isAccent = i >= line1Chars.length;
          if (!isAccent) {
            // Interpolate bone (#EFEBE3) -> warm molten amber (#F0A450)
            const r = Math.round(239 + (240 - 239) * st.heat);
            const g = Math.round(235 + (164 - 235) * st.heat);
            const b = Math.round(227 + (80 - 227) * st.heat);
            el.style.color = `rgb(${r}, ${g}, ${b})`;
          } else {
            // Interpolate amber (#E2984A) -> luminous tungsten ivory (#FFF2DC)
            const r = Math.round(226 + (255 - 226) * st.heat);
            const g = Math.round(152 + (242 - 152) * st.heat);
            const b = Math.round(74 + (220 - 74) * st.heat);
            el.style.color = `rgb(${r}, ${g}, ${b})`;
          }
          el.style.textShadow =
            st.heat > 0.12
              ? `0 ${Math.round(st.heat * 14)}px ${Math.round(st.heat * 34)}px rgba(226, 152, 74, ${(st.heat * 0.42).toFixed(3)})`
              : '';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [totalCount, line1Chars.length]);

  return (
    <h1 ref={containerRef} className="hero__title interactive-name" aria-label={`${firstLine} ${accentLine}`}>
      <span className="interactive-name__line" aria-hidden="true">
        {line1Chars.map((ch, idx) => (
          <span
            key={`l1-${idx}`}
            ref={(el) => {
              glyphRefs.current[idx] = el;
            }}
            className="interactive-name__glyph"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
      <span className="interactive-name__line hero__title-accent" aria-hidden="true">
        {line2Chars.map((ch, idx) => (
          <span
            key={`l2-${idx}`}
            ref={(el) => {
              glyphRefs.current[line1Chars.length + idx] = el;
            }}
            className="interactive-name__glyph interactive-name__glyph--italic"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </h1>
  );
}
