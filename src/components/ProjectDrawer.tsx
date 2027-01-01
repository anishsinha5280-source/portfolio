import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import gsap from 'gsap';
import { NIGHTSHIFT, type ProjectEntry } from '../data/portfolio';
import { assetUrl } from '../utils/asset';
import { ProjectSchematic } from './Diagrams';

export type DossierTarget =
  | { kind: 'project'; project: ProjectEntry }
  | { kind: 'nightshift' }
  | null;

interface ProjectDrawerProps {
  target: DossierTarget;
  onClose: () => void;
}

export function ProjectDrawer({ target, onClose }: ProjectDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const animateClose = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(panelRef.current, { xPercent: 100, duration: 0.34, ease: 'power3.in' }).to(
      backdropRef.current,
      { opacity: 0, duration: 0.25, ease: 'power2.out' },
      '<+0.05',
    );
  };

  /* Reset body scroll strictly on unmount safety */
  useEffect(() => {
    if (!target) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.5, ease: 'expo.out' },
      );
      gsap.from(panelRef.current?.querySelectorAll('[data-drawer-stagger]') || [], {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.045,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') animateClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [target]);

  if (!target) return null;

  const isNightShift = target.kind === 'nightshift';
  const title = isNightShift ? NIGHTSHIFT.title : target.project.title;
  const subtitle = isNightShift ? NIGHTSHIFT.subtitle : target.project.subtitle;
  const image = isNightShift ? NIGHTSHIFT.desktopImage : target.project.image;
  const alt = isNightShift
    ? 'NightShift Vice Bay scene with Volterra GT sports coupe at dusk'
    : target.project.imageAlt;
  const maturityLabel = isNightShift ? NIGHTSHIFT.maturityLabel : target.project.maturityLabel;
  const stampClass =
    !isNightShift && target.project.maturity === 'academic' ? 'stamp--academic' : 'stamp--shipped';
  const liveUrl = isNightShift ? NIGHTSHIFT.liveUrl : target.project.liveUrl;
  const repoUrl = isNightShift ? NIGHTSHIFT.repoUrl : target.project.repoUrl;
  const stack = isNightShift ? NIGHTSHIFT.stack : target.project.stack;

  return (
    <div
      ref={backdropRef}
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) animateClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel" data-lenis-prevent>
        <div className="drawer-head" data-drawer-stagger>
          <span className={`stamp ${stampClass}`}>{maturityLabel}</span>
          <button
            ref={closeRef}
            type="button"
            className="drawer-close"
            onClick={animateClose}
            data-cursor="CLOSE"
            aria-label="Close project dossier"
          >
            <X size={16} strokeWidth={1.7} />
            Close
          </button>
        </div>

        <div data-drawer-stagger>
          <h2 id="dossier-title" className="drawer-title">
            {title}
          </h2>
          <p className="drawer-subtitle">{subtitle}</p>
        </div>

        <img src={assetUrl(image)} alt={alt} className="drawer-img" data-drawer-stagger />

        {isNightShift ? (
          <>
            <div data-drawer-stagger>
              <p className="drawer-section-label">Overview</p>
              <p className="drawer-prose">{NIGHTSHIFT.lead}</p>
            </div>

            <div data-drawer-stagger>
              <p className="drawer-section-label">Five Checkpoint Runs</p>
              <div className="toolkit-table">
                {NIGHTSHIFT.runs.map((run) => (
                  <div
                    key={run.index}
                    className="toolkit-row"
                    style={{ paddingBlock: '0.8rem', gridTemplateColumns: '1fr auto' }}
                  >
                    <div>
                      <h3 className="toolkit-row__domain" style={{ fontSize: '0.94rem' }}>
                        {run.index} · {run.name} ({run.district})
                      </h3>
                      <p className="toolkit-row__note">{run.detail}</p>
                    </div>
                    <span className="tabular section-rule__meta" style={{ color: 'var(--accent-amber)' }}>
                      {run.timeSeconds}s · {run.traffic} cars
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div data-drawer-stagger>
              <p className="drawer-section-label">Rendering &amp; Runtime Notes</p>
              <ul className="drawer-list">
                {NIGHTSHIFT.renderingNotes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <>
            <div data-drawer-stagger>
              <p className="drawer-section-label">Architecture</p>
              <p className="drawer-prose">{target.project.architecture}</p>
            </div>

            <div className="drawer-diagram" data-drawer-stagger>
              <p className="drawer-section-label" style={{ marginBottom: '0.65rem' }}>
                System Flow
              </p>
              <ProjectSchematic type={target.project.diagramType} />
            </div>

            <div data-drawer-stagger>
              <p className="drawer-section-label">Verified Capabilities</p>
              <ul className="drawer-list">
                {target.project.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            {target.project.note && (
              <p className="evidence-note" style={{ margin: 0 }} data-drawer-stagger>
                {target.project.note}
              </p>
            )}
          </>
        )}

        <div data-drawer-stagger>
          <p className="drawer-section-label">Technology Stack</p>
          <p className="topic-line" style={{ color: 'var(--ink-silver)', lineHeight: 1.8 }}>
            {stack.join(' · ')}
          </p>
        </div>

        <div className="drawer-actions" data-drawer-stagger>
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              {isNightShift ? 'Play NightShift' : 'Open Live Demo'} <ArrowUpRight size={16} />
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noreferrer" className="btn-quiet">
              GitHub Repository <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
