import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AtelierPreloader } from './components/AtelierPreloader';
import { OpticalCursor } from './components/OpticalCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectDeck } from './components/ProjectDeck';
import { ProfileAndColophon } from './components/ProfileAndColophon';
import { ProjectDrawer } from './components/ProjectDrawer';
import type { DeckItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [dossier, setDossier] = useState<DeckItem | null>(null);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);
  const handleOpenDossier = useCallback((item: DeckItem) => setDossier(item), []);
  const handleCloseDossier = useCallback(() => setDossier(null), []);

  useEffect(() => {
    if (dossier) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [dossier]);

  /* Smooth anchor navigation synced to Lenis */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = hash === '#top' ? 0 : document.querySelector<HTMLElement>(hash);
      if (target === null) return;
      e.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.0 });
      else if (typeof target === 'number') window.scrollTo({ top: target });
      else target.scrollIntoView({ behavior: 'auto' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  /* Lenis + ScrollTrigger subtle choreography */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafTick: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      rafTick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const progressBar = document.getElementById('scroll-progress-bar');
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          });
        }

        gsap.to('[data-hero-parallax]', {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-copy]', {
          yPercent: -20,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('[data-split-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal-block]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        const profileParallax = document.querySelector('[data-profile-parallax]');
        if (profileParallax) {
          gsap.fromTo(
            profileParallax,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: '#profile',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, root);

      return () => ctx.revert();
    });

    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh);
    return () => {
      window.removeEventListener('load', onLoadRefresh);
      if (rafTick) gsap.ticker.remove(rafTick);
      lenis?.destroy();
      lenisRef.current = null;
      mm.revert();
    };
  }, []);

  /* Hero shutter reveal right as preloader doors part */
  useEffect(() => {
    if (!introDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-hero-copy]', {
      y: 36,
      opacity: 0,
      duration: 0.95,
      clearProps: 'transform,opacity',
    })
      .from(
        '[data-hero-frame]',
        { scale: 0.95, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' },
        0.04,
      )
      .from(
        '[data-hero-side]',
        { y: 24, opacity: 0, duration: 0.82, clearProps: 'transform,opacity' },
        0.16,
      )
      .from(
        '[data-hero-meta]',
        { y: 12, opacity: 0, duration: 0.7, clearProps: 'transform,opacity' },
        0.28,
      );

    return () => {
      tl.kill();
    };
  }, [introDone]);

  return (
    <div ref={rootRef}>
      <AtelierPreloader onComplete={handleIntroComplete} />
      <OpticalCursor />
      <Header />
      <main id="main-content">
        <Hero />
        <ProjectDeck onOpenDossier={handleOpenDossier} />
        <ProfileAndColophon />
      </main>
      <ProjectDrawer item={dossier} onClose={handleCloseDossier} />
    </div>
  );
}

export default App;
