import { useEffect, useRef } from 'react';

interface AtmosphereCanvasProps {
  variant: 'nightshift' | 'mist';
  mood?: 'morning' | 'dusk' | 'night' | 'split';
}

interface Streak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
}

export function AtmosphereCanvas({ variant, mood = 'dusk' }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moodRef = useRef(mood);
  moodRef.current = mood;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const count = variant === 'nightshift' ? 54 : 68;
    const streaks: Streak[] = [];
    const seed = () => {
      streaks.length = 0;
      for (let i = 0; i < count; i++) {
        streaks.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 600),
          len: variant === 'nightshift' ? 14 + Math.random() * 28 : 18 + Math.random() * 44,
          speed: variant === 'nightshift' ? 4.2 + Math.random() * 5.8 : 2.2 + Math.random() * 4.0,
          alpha: 0.08 + Math.random() * 0.24,
          width: 0.6 + Math.random() * 1.1,
        });
      }
    };

    resize();
    seed();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) rafId = requestAnimationFrame(render);
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    let last = performance.now();
    const render = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(34, now - last) / 16.666;
      last = now;
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;

      if (variant === 'nightshift') {
        const m = moodRef.current;
        // Sweeping distant horizon bokeh pulses echoing coastal traffic & sun rays
        const pulseX = width * (0.68 + Math.sin(t * 0.42) * 0.06);
        const pulseY = height * 0.48;
        const glowColor =
          m === 'morning'
            ? 'rgba(255, 224, 166, 0.22)'
            : m === 'night'
              ? 'rgba(92, 134, 186, 0.14)'
              : 'rgba(226, 134, 72, 0.18)';

        const g = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, width * 0.34);
        g.addColorStop(0, glowColor);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);

        // Moving subtle taillight / rain bokeh streaks
        for (const s of streaks) {
          s.y += s.speed * dt;
          s.x += (m === 'morning' ? 0.3 : -0.8) * dt;
          if (s.y > height + 40) {
            s.y = -30;
            s.x = Math.random() * width;
          }
          if (s.x < -30) s.x = width + 20;
          if (s.x > width + 30) s.x = -20;

          const col =
            m === 'morning'
              ? `rgba(255, 240, 210, ${(s.alpha * 0.45).toFixed(3)})`
              : m === 'night'
                ? `rgba(170, 200, 232, ${(s.alpha * 0.92).toFixed(3)})`
                : `rgba(239, 198, 160, ${(s.alpha * 0.65).toFixed(3)})`;

          ctx.strokeStyle = col;
          ctx.lineWidth = s.width;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + (m === 'morning' ? 0 : -2.5), s.y + s.len);
          ctx.stroke();
        }
      } else {
        // Drifting slate mist bands + fine rain across Robo Rebellion courtyard
        const fog1X = ((t * 18) % (width * 1.6)) - width * 0.3;
        const fog = ctx.createRadialGradient(fog1X, height * 0.62, 0, fog1X, height * 0.62, width * 0.45);
        fog.addColorStop(0, 'rgba(130, 158, 178, 0.14)');
        fog.addColorStop(1, 'rgba(12, 16, 20, 0)');
        ctx.fillStyle = fog;
        ctx.fillRect(0, 0, width, height);

        // Warm sodium lamp atmospheric flicker bloom on right side
        const lampAlpha = 0.14 + Math.sin(t * 2.1) * 0.025 + Math.sin(t * 7.3) * 0.01;
        const lamp = ctx.createRadialGradient(
          width * 0.68,
          height * 0.52,
          0,
          width * 0.68,
          height * 0.52,
          width * 0.22,
        );
        lamp.addColorStop(0, `rgba(226, 152, 74, ${lampAlpha.toFixed(3)})`);
        lamp.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lamp;
        ctx.fillRect(0, 0, width, height);

        // Soft vertical rain threads
        for (const s of streaks) {
          s.y += s.speed * 1.6 * dt;
          s.x -= 0.45 * dt;
          if (s.y > height + 40) {
            s.y = -40;
            s.x = Math.random() * width;
          }
          if (s.x < -10) s.x = width + 10;
          ctx.strokeStyle = `rgba(205, 220, 232, ${(s.alpha * 0.6).toFixed(3)})`;
          ctx.lineWidth = s.width * 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - 3, s.y + s.len);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}
