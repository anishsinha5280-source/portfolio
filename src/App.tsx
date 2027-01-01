import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AtelierPreloader } from './components/AtelierPreloader';
import { OpticalCursor } from './components/OpticalCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { KineticTicker } from './components/KineticTicker';
import { NightShiftStage } from './components/NightShiftStage';
import { ArchiveReel } from './components/ArchiveReel';
import { ResearchAndConcepts } from './components/ResearchAndConcepts';
import { ProfileAndColophon } from './components/ProfileAndColophon';
import { ProjectDrawer, type DossierTarget } from './components/ProjectDrawer';
import type { ProjectEntry } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [dossier, setDossier] = useState<DossierTarget>(null);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleSelectProject = useCallback((project: ProjectEntry) => {
    setDossier({ kind: 'project', project });
  }, []);

  const handleOpenNightShift = useCallback(() => {
    setDossier({ kind: 'nightshift' });
  }, []);

  const handleCloseDossier = useCallback(() => {
    setDossier(null);
  }, []);

  /* Pause smooth scrolling when dossier drawer is open */
  useEffect(() => {
    if (dossier) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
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
      if (hash === '#work') {
        const archivePin = ScrollTrigger.getById('archive-pin');
        if (archivePin) {
          window.dispatchEvent(new CustomEvent('archive:plate', { detail: 1 }));
          if (lenisRef.current) {
            lenisRef.current.scrollTo(archivePin.start, { duration: 1.05, force: true });
          } else {
            window.scrollTo({ top: archivePin.start, behavior: 'auto' });
          }
          return;
        }
      }
      if (hash === '#nightshift') {
        const nsPin = ScrollTrigger.getById('nightshift-pin');
        if (nsPin) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(nsPin.start, { duration: 1.05, force: true });
          } else {
            window.scrollTo({ top: nsPin.start, behavior: 'auto' });
          }
          return;
        }
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.15 });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target });
      } else {
        target.scrollIntoView({ behavior: 'auto' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  /* Main Lenis + GSAP ScrollTrigger choreography */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafTick: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      rafTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        /* 1. Top optical scroll-progress hairline rail */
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

        /* 2. Hero multi-layer parallax scrub */
        gsap.to('[data-hero-parallax]', {
          yPercent: 18,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-copy]', {
          yPercent: -24,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-side]', {
          yPercent: -16,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        /* 3. Scroll-velocity-reactive horizontal kinetic ticker */
        const tickerTrack = document.querySelector<HTMLElement>('[data-ticker-track]');
        if (tickerTrack) {
          const baseAnim = gsap.to(tickerTrack, {
            xPercent: -33.333,
            repeat: -1,
            duration: 28,
            ease: 'none',
          });
          let boostReset: gsap.core.Tween | null = null;
          ScrollTrigger.create({
            trigger: '[data-ticker]',
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              const vel = self.getVelocity();
              const targetScale = Math.max(-4.5, Math.min(4.5, 1 + vel / 450));
              gsap.to(baseAnim, { timeScale: targetScale, duration: 0.18, overwrite: 'auto' });
              boostReset?.kill();
              boostReset = gsap.to(baseAnim, {
                timeScale: vel < -50 ? -1 : 1,
                duration: 0.9,
                delay: 0.14,
                ease: 'power2.out',
              });
            },
          });
        }

        /* 4. Atmospheric chapter ground temperature shifts */
        const stops = gsap.utils.toArray<HTMLElement>('[data-ground-stop]');
        stops.forEach((section) => {
          const targetColor = section.dataset.groundStop;
          if (!targetColor) return;
          ScrollTrigger.create({
            trigger: section,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => {
              gsap.to(document.documentElement, {
                '--stage-bg': targetColor,
                duration: 0.9,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
            onEnterBack: () => {
              gsap.to(document.documentElement, {
                '--stage-bg': targetColor,
                duration: 0.9,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
          });
        });

        /* 5. Dramatic masked section heading shutter reveals */
        gsap.utils.toArray<HTMLElement>('[data-split-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 48,
            opacity: 0,
            duration: 0.95,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        /* 6. Staggered editorial block & discipline row reveals */
        gsap.utils.toArray<HTMLElement>('[data-reveal-block]').forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        gsap.from('.discipline-list__row', {
          x: 32,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.discipline-list',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.toolkit-row', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.toolkit-table',
            start: 'top 88%',
            once: true,
          },
        });

        /* 7. Concept frame dramatic diagonal aperture & depth parallax (Robo Rebellion) */
        const conceptFrame = document.querySelector('[data-concept-aperture]');
        const conceptImg = document.querySelector('[data-concept-img]');
        if (conceptFrame && conceptImg) {
          gsap.fromTo(
            conceptFrame,
            { clipPath: 'inset(12% 7% 12% 7%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: conceptFrame,
                start: 'top 92%',
                end: 'top 22%',
                scrub: 0.55,
              },
            },
          );
          gsap.fromTo(
            conceptImg,
            { yPercent: -10, scale: 1.14 },
            {
              yPercent: 8,
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: conceptFrame,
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

    /* Desktop-only pinned storytelling stages + velocity skew physics */
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      let jumpListener: ((e: Event) => void) | null = null;
      const ctx = gsap.context(() => {
        /* 8. NightShift pinned widescreen screening room */
        const nightshiftAperture = document.querySelector('[data-nightshift-aperture]');
        const nightshiftImg = document.querySelector('[data-nightshift-img]');

        if (nightshiftAperture && nightshiftImg) {
          let lastBeat = -1;
          const nsTl = gsap.timeline({
            scrollTrigger: {
              id: 'nightshift-pin',
              trigger: '#nightshift',
              start: 'top top',
              end: '+=150%',
              pin: true,
              scrub: 0.55,
              anticipatePin: 1,
              onUpdate: (self) => {
                window.dispatchEvent(new CustomEvent('nightshift:progress', { detail: self.progress }));
                const idx = Math.min(2, Math.floor(self.progress * 3));
                if (idx !== lastBeat) {
                  lastBeat = idx;
                  window.dispatchEvent(new CustomEvent('nightshift:beat', { detail: idx }));
                }
              },
            },
          });

          nsTl
            .fromTo(
              nightshiftAperture,
              { clipPath: 'inset(7% 8% 7% 8%)', scale: 0.96 },
              { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.42, ease: 'power2.out' },
              0,
            )
            .fromTo(
              nightshiftImg,
              { scale: 1.14, yPercent: -3 },
              { scale: 1.0, yPercent: 3, duration: 1, ease: 'none' },
              0,
            );
        }

        /* 9. Horizontal contact-sheet filmstrip with velocity skewX lean */
        const track = document.querySelector<HTMLElement>('[data-archive-track]');
        const viewport = document.querySelector<HTMLElement>('[data-archive-viewport]');
        if (track && viewport) {
          const cards = gsap.utils.toArray<HTMLElement>('.plate-card');
          const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          const totalPlates = cards.length;
          let lastPlate = 1;

          const skewSetters = cards.map((card) =>
            gsap.quickTo(card, 'skewX', { duration: 0.42, ease: 'power3.out' }),
          );

          const horizontalTween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              id: 'archive-pin',
              trigger: '#work',
              start: 'top top',
              end: () => `+=${Math.max(getDistance() * 1.15, 700)}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onEnterBack: () => {
                lastPlate = totalPlates;
                window.dispatchEvent(new CustomEvent('archive:plate', { detail: totalPlates }));
              },
              onLeaveBack: () => {
                lastPlate = 1;
                window.dispatchEvent(new CustomEvent('archive:plate', { detail: 1 }));
              },
              onLeave: () => {
                lastPlate = totalPlates;
                window.dispatchEvent(new CustomEvent('archive:plate', { detail: totalPlates }));
              },
              onUpdate: (self) => {
                const rawSkew = gsap.utils.clamp(-3.2, 3.2, self.getVelocity() / -650);
                skewSetters.forEach((fn) => fn(rawSkew));

                const current = Math.min(
                  totalPlates,
                  Math.max(1, Math.round(self.progress * (totalPlates - 1)) + 1),
                );
                if (current !== lastPlate) {
                  lastPlate = current;
                  window.dispatchEvent(new CustomEvent('archive:plate', { detail: current }));
                }
              },
            },
          });

          jumpListener = (e: Event) => {
            const st = ScrollTrigger.getById('archive-pin');
            if (!st) return;
            const idx = (e as CustomEvent<number>).detail;
            const ratio = totalPlates > 1 ? Math.max(0, Math.min(1, idx / (totalPlates - 1))) : 0;
            const destY = Math.round(st.start + (st.end - st.start) * ratio);
            lastPlate = idx + 1;
            window.dispatchEvent(new CustomEvent('archive:plate', { detail: lastPlate }));
            if (lenisRef.current) {
              lenisRef.current.scrollTo(destY, { duration: 0.9, force: true });
            } else {
              window.scrollTo({ top: destY, behavior: 'auto' });
            }
          };
          window.addEventListener('archive:jump', jumpListener);

          /* Subtle parallax drift inside each horizontal plate */
          gsap.utils.toArray<HTMLElement>('[data-plate-img]').forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -6 },
              {
                xPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.closest('.plate-card'),
                  containerAnimation: horizontalTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            );
          });
        }
      }, root);

      return () => {
        if (jumpListener) window.removeEventListener('archive:jump', jumpListener);
        ctx.revert();
      };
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

  /* Hero shutter-masked line reveal triggered right as preloader doors part */
  useEffect(() => {
    if (!introDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-hero-line]', {
      yPercent: 112,
      duration: 1.05,
      stagger: 0.09,
      clearProps: 'transform',
    })
      .from(
        '[data-hero-frame]',
        {
          scale: 0.94,
          opacity: 0,
          duration: 0.95,
          clearProps: 'transform,opacity',
        },
        0.05,
      )
      .from(
        '[data-hero-side]',
        {
          y: 24,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
        },
        0.2,
      )
      .from(
        '[data-hero-meta]',
        {
          y: 14,
          opacity: 0,
          duration: 0.7,
          clearProps: 'transform,opacity',
        },
        0.32,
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
        <Manifesto />
        <KineticTicker />
        <NightShiftStage onOpenDossier={handleOpenNightShift} />
        <ArchiveReel onSelectProject={handleSelectProject} />
        <ResearchAndConcepts />
        <ProfileAndColophon />
      </main>
      <ProjectDrawer target={dossier} onClose={handleCloseDossier} />
    </div>
  );
}

export default App;
