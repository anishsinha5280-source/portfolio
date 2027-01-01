import { useEffect, useRef } from 'react';

interface Mote {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    let targetX = 0.65;
    let targetY = 0.42;
    let curX = 0.65;
    let curY = 0.42;

    const count = window.innerWidth < 768 ? 36 : 78;
    const motes: Mote[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      motes.length = 0;
      for (let i = 0; i < count; i++) {
        const z = 0.25 + Math.random() * 0.95;
        motes.push({
          x: Math.random() * (width || 1440),
          y: Math.random() * (height || 900),
          z,
          vx: (-0.08 + Math.random() * 0.16) * z,
          vy: (-0.18 - Math.random() * 0.28) * z,
          r: (0.7 + Math.random() * 1.9) * z,
          alpha: 0.16 + Math.random() * 0.46,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    seed();

    const onPointer = (e: PointerEvent) => {
      if (width <= 0 || height <= 0) return;
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / width;
      targetY = (e.clientY - rect.top) / height;
    };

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

      curX += (targetX - curX) * 0.055 * dt;
      curY += (targetY - curY) * 0.055 * dt;

      ctx.clearRect(0, 0, width, height);

      // Subtle interactive tungsten darkroom spotlight tracking cursor
      const lx = curX * width;
      const ly = curY * height;
      const rad = Math.max(width, height) * 0.38;
      const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad);
      grad.addColorStop(0, 'rgba(226, 152, 74, 0.14)');
      grad.addColorStop(0.32, 'rgba(226, 152, 74, 0.045)');
      grad.addColorStop(1, 'rgba(11, 12, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Whisper-thin diagonal exposure caustic beam reacting faintly to pointer
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const shift = (curX - 0.5) * 90;
      const beam = ctx.createLinearGradient(width * 0.95 + shift, -60, width * 0.2 + shift, height);
      beam.addColorStop(0, 'rgba(226, 152, 74, 0.13)');
      beam.addColorStop(0.45, 'rgba(226, 152, 74, 0.025)');
      beam.addColorStop(1, 'rgba(226, 152, 74, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(width * 0.72 + shift, 0);
      ctx.lineTo(width * 1.05 + shift, 0);
      ctx.lineTo(width * 0.45 + shift, height);
      ctx.lineTo(width * 0.12 + shift, height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Dust motes suspended inside the tungsten light shaft
      const timeSec = now * 0.001;
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const px = m.x + (curX - 0.5) * -32 * m.z;
        const py = m.y + (curY - 0.5) * -22 * m.z;

        const dist = Math.hypot(px - lx, py - ly);
        const boost = Math.max(0, 1 - dist / (rad * 0.85));
        const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 1.5 + m.phase);
        const alpha = Math.min(0.9, (m.alpha * twinkle + boost * 0.38));

        ctx.beginPath();
        ctx.arc(px, py, m.r + boost * 0.75, 0, Math.PI * 2);
        ctx.fillStyle =
          boost > 0.3
            ? `rgba(245, 188, 120, ${alpha.toFixed(3)})`
            : `rgba(239, 235, 227, ${(alpha * 0.58).toFixed(3)})`;
        ctx.fill();
      }

      // Faint optical crosshair reticle centered softly near pointer
      ctx.strokeStyle = 'rgba(226, 152, 74, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx - 26, ly);
      ctx.lineTo(lx - 8, ly);
      ctx.moveTo(lx + 8, ly);
      ctx.lineTo(lx + 26, ly);
      ctx.moveTo(lx, ly - 26);
      ctx.lineTo(lx, ly - 8);
      ctx.moveTo(lx, ly + 8);
      ctx.lineTo(lx, ly + 26);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
