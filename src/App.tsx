import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { NightShiftStage } from './components/NightShiftStage';
import { ArchiveReel } from './components/ArchiveReel';
import { ResearchAndConcepts } from './components/ResearchAndConcepts';
import { ProfileAndColophon } from './components/ProfileAndColophon';
import { ProjectDrawer, type DossierTarget } from './components/ProjectDrawer';
import type { ProjectEntry } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [dossier, setDossier] = useState<DossierTarget>(null);

  const handleSelectProject = useCallback((project: ProjectEntry) => {
    setDossier({ kind: 'project', project });
  }, []);

  const handleOpenNightShift = useCallback(() => {
    setDossier({ kind: 'nightshift' });
  }, []);

  const handleCloseDossier = useCallback(() => {
    setDossier(null);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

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
              scrub: 0.25,
            },
          });
        }

        /* 2. Hero entrance choreography (visible-safe initial state) */
        const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        heroTl
          .from('[data-hero-parallax]', {
            scale: 1.07,
            duration: 1.4,
            clearProps: 'scale',
          })
          .from(
            '[data-hero-frame]',
            {
              scale: 0.96,
              opacity: 0,
              duration: 1.0,
              clearProps: 'transform,opacity',
            },
            0.05,
          )
          .from(
            '[data-hero-copy]',
            {
              y: 28,
              opacity: 0,
              duration: 0.95,
              clearProps: 'transform,opacity',
            },
            0.12,
          )
          .from(
            '[data-hero-side]',
            {
              y: 20,
              opacity: 0,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            0.28,
          )
          .from(
            '[data-hero-meta]',
            {
              y: 12,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            0.42,
          );

        /* 3. Hero subtle multi-layer parallax scrub */
        gsap.to('[data-hero-parallax]', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('[data-hero-copy]', {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        /* 4. Atmospheric chapter ground temperature shifts */
        const stops = gsap.utils.toArray<HTMLElement>('[data-ground-stop]');
        stops.forEach((section) => {
          const targetColor = section.dataset.groundStop;
          if (!targetColor) return;
          ScrollTrigger.create({
            trigger: section,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => {
              gsap.to(document.documentElement, {
                '--stage-bg': targetColor,
                duration: 0.85,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
            onEnterBack: () => {
              gsap.to(document.documentElement, {
                '--stage-bg': targetColor,
                duration: 0.85,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            },
          });
        });

        /* 5. Editorial section entrance reveals (transform only for reliability) */
        gsap.utils.toArray<HTMLElement>('[data-reveal-line]').forEach((el) => {
          gsap.from(el, {
            y: 30,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal-block]').forEach((el) => {
          gsap.from(el, {
            y: 22,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        /* 6. Concept frame aperture & parallax reveal (Robo Rebellion) */
        const conceptFrame = document.querySelector('[data-concept-aperture]');
        const conceptImg = document.querySelector('[data-concept-img]');
        if (conceptFrame && conceptImg) {
          gsap.fromTo(
            conceptFrame,
            { clipPath: 'inset(6% 4% 6% 4%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: conceptFrame,
                start: 'top 88%',
                end: 'top 25%',
                scrub: 0.6,
              },
            },
          );
          gsap.fromTo(
            conceptImg,
            { yPercent: -6 },
            {
              yPercent: 6,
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

    /* Desktop-only pinned storytelling stages */
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        /* 7. NightShift pinned widescreen screening room */
        const nightshiftAperture = document.querySelector('[data-nightshift-aperture]');
        const nightshiftImg = document.querySelector('[data-nightshift-img]');

        if (nightshiftAperture && nightshiftImg) {
          let lastBeat = -1;
          const nsTl = gsap.timeline({
            scrollTrigger: {
              trigger: '#nightshift',
              start: 'top top',
              end: '+=145%',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              onUpdate: (self) => {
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
              { clipPath: 'inset(5% 6% 5% 6%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power2.out' },
              0,
            )
            .fromTo(
              nightshiftImg,
              { scale: 1.08, yPercent: -2 },
              { scale: 1.0, yPercent: 2, duration: 1, ease: 'none' },
              0,
            );
        }

        /* 8. Horizontal contact-sheet filmstrip gallery (6 shipped/academic builds) */
        const track = document.querySelector<HTMLElement>('[data-archive-track]');
        const viewport = document.querySelector<HTMLElement>('[data-archive-viewport]');
        if (track && viewport) {
          const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          const totalPlates = track.querySelectorAll('.plate-card').length;
          let lastPlate = 1;

          const horizontalTween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '#work',
              start: 'top top',
              end: () => `+=${Math.max(getDistance() * 1.1, 600)}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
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

          /* Subtle parallax drift inside each horizontal plate */
          gsap.utils.toArray<HTMLElement>('[data-plate-img]').forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -4 },
              {
                xPercent: 4,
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

      return () => ctx.revert();
    });

    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh);
    return () => {
      window.removeEventListener('load', onLoadRefresh);
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <Header />
      <main id="main-content">
        <Hero />
        <Manifesto />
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
