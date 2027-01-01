import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { OWNER } from '../data/portfolio';

export function AtelierPreloader({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const countEl = document.getElementById('preloader-count');
    const barEl = document.getElementById('preloader-bar');
    const topDoor = document.getElementById('preloader-top');
    const botDoor = document.getElementById('preloader-bottom');
    const center = document.getElementById('preloader-center');

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setVisible(false);
        onComplete();
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 0.56,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(obj.val);
        if (countEl) countEl.textContent = String(n).padStart(3, '0');
        if (barEl) barEl.style.transform = `scaleX(${n / 100})`;
      },
    })
      .to(
        center,
        {
          opacity: 0,
          y: -12,
          duration: 0.22,
          ease: 'power2.in',
        },
        '+=0.05',
      )
      .to(
        topDoor,
        {
          yPercent: -100,
          duration: 0.52,
          ease: 'expo.inOut',
        },
        '-=0.08',
      )
      .to(
        botDoor,
        {
          yPercent: 100,
          duration: 0.52,
          ease: 'expo.inOut',
        },
        '<',
      );

    return () => {
      document.body.style.overflow = prevOverflow;
      tl.kill();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div id="preloader-top" className="preloader__door preloader__door--top" />
      <div id="preloader-bottom" className="preloader__door preloader__door--bottom" />
      <div id="preloader-center" className="preloader__center">
        <div className="preloader__mark">
          <span className="brand-mark__box">{OWNER.monogram}</span>
          <span className="preloader__name">
            {OWNER.name} <em>{OWNER.studioTitle}</em>
          </span>
        </div>
        <div className="preloader__meter">
          <div id="preloader-bar" className="preloader__meter-fill" />
        </div>
        <div className="preloader__meta tabular">
          <span>EXPOSURE CALIBRATION</span>
          <span id="preloader-count">000</span>
        </div>
      </div>
    </div>
  );
}
