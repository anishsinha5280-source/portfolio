import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MoveHorizontal, X } from 'lucide-react';
import gsap from 'gsap';
import { NIGHTSHIFT, type DeckItem } from '../data/portfolio';
import { assetUrl } from '../utils/asset';
import { NetworkTopologyDiagram, ProjectSchematic } from './Diagrams';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface ProjectDrawerProps {
  item: DeckItem | null;
  onClose: () => void;
}

type Mood = 'morning' | 'dusk' | 'night' | 'split';

export function ProjectDrawer({ item, onClose }: ProjectDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const splitBoxRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const [mood, setMood] = useState<Mood>('split');
  const [splitPos, setSplitPos] = useState(50);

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

  useEffect(() => {
    if (!item) return;
    setMood('split');
    setSplitPos(50);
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
        stagger: 0.04,
        delay: 0.14,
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
  }, [item]);

  if (!item) return null;

  const stampClass =
    item.maturity === 'research'
      ? 'stamp--research'
      : item.maturity === 'concept'
        ? 'stamp--concept'
        : item.maturity === 'academic'
          ? 'stamp--academic'
          : 'stamp--shipped';

  const updateSplit = (clientX: number) => {
    const el = splitBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSplitPos(Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100)));
  };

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
          <span className={`stamp ${stampClass}`}>
            {item.code} · {item.maturityLabel}
          </span>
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
            {item.title}
          </h2>
          <p className="drawer-subtitle" style={{ color: item.accentHex }}>
            {item.subtitle}
          </p>
        </div>

        {item.hasNightShiftLab ? (
          <div data-drawer-stagger>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', gap: '1rem', flexWrap: 'wrap' }}>
              <span className="drawer-section-label" style={{ margin: 0 }}>
                Vice Bay Lighting Exposure
              </span>
              <div className="mood-switch" role="group" aria-label="Preview lighting mood">
                {(['morning', 'dusk', 'night', 'split'] as Mood[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`mood-switch__btn mood-switch__btn--sm ${mood === option ? 'is-active' : ''}`}
                    aria-pressed={mood === option}
                    onClick={() => setMood(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={splitBoxRef}
              className={`nightshift-frame drawer-ns-frame ${mood === 'split' ? 'is-split' : ''}`}
              onPointerDown={(e) => {
                if (mood !== 'split') return;
                draggingRef.current = true;
                updateSplit(e.clientX);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current && mood === 'split') updateSplit(e.clientX);
              }}
              onPointerUp={(e) => {
                draggingRef.current = false;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
            >
              <img
                src={assetUrl(NIGHTSHIFT.desktopImage)}
                alt="NightShift Vice Bay scene with Volterra GT sports coupe"
                className={`nightshift-frame__img is-${mood === 'split' ? 'night' : mood}`}
                draggable={false}
              />
              <div
                className={`nightshift-frame__tint is-${mood === 'split' ? 'night' : mood}`}
                aria-hidden="true"
              />
              {mood === 'split' && (
                <>
                  <div
                    className="nightshift-split-layer"
                    style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                    aria-hidden="true"
                  >
                    <img
                      src={assetUrl(NIGHTSHIFT.desktopImage)}
                      alt=""
                      className="nightshift-frame__img is-morning"
                      draggable={false}
                    />
                    <div className="nightshift-frame__tint is-morning" />
                  </div>
                  <div
                    className="nightshift-divider"
                    style={{ left: `${splitPos}%` }}
                    role="slider"
                    tabIndex={0}
                    aria-label="Compare Morning and Night lighting exposure"
                    aria-valuemin={8}
                    aria-valuemax={92}
                    aria-valuenow={Math.round(splitPos)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowLeft') setSplitPos((p) => Math.max(8, p - 5));
                      if (e.key === 'ArrowRight') setSplitPos((p) => Math.min(92, p + 5));
                    }}
                  >
                    <span className="nightshift-divider__handle">
                      <MoveHorizontal size={14} strokeWidth={2} />
                    </span>
                  </div>
                  <span className="nightshift-split-tag nightshift-split-tag--left">Morning</span>
                  <span className="nightshift-split-tag nightshift-split-tag--right">Night</span>
                </>
              )}
              <AtmosphereCanvas variant="nightshift" mood={mood} />
            </div>
          </div>
        ) : (
          <div className="drawer-media-wrap" data-drawer-stagger>
            <img src={assetUrl(item.image)} alt={item.imageAlt} className="drawer-img" />
            {item.id === 'robo-rebellion' && <AtmosphereCanvas variant="mist" />}
          </div>
        )}

        <div data-drawer-stagger>
          <p className="drawer-section-label">Overview &amp; Architecture</p>
          <p className="drawer-prose">{item.architecture}</p>
        </div>

        {item.hasNightShiftLab && (
          <div data-drawer-stagger>
            <p className="drawer-section-label">Five Checkpoint Runs</p>
            <div className="toolkit-table">
              {NIGHTSHIFT.runs.map((run) => (
                <div
                  key={run.index}
                  className="toolkit-row"
                  style={{ paddingBlock: '0.75rem', gridTemplateColumns: '1fr auto' }}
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
        )}

        {item.diagramType && (
          <div className="drawer-diagram" data-drawer-stagger>
            <p className="drawer-section-label" style={{ marginBottom: '0.65rem' }}>
              System Flow
            </p>
            <ProjectSchematic type={item.diagramType} />
          </div>
        )}

        {item.hasTopology && (
          <div data-drawer-stagger>
            <p className="drawer-section-label">Interactive VLAN Topology</p>
            <NetworkTopologyDiagram />
          </div>
        )}

        <div data-drawer-stagger>
          <p className="drawer-section-label">
            {item.maturity === 'shipped' || item.maturity === 'academic'
              ? 'Verified Capabilities'
              : 'Scope & Focus'}
          </p>
          <ul className="drawer-list">
            {item.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        {item.note && (
          <p className="evidence-note" style={{ margin: 0 }} data-drawer-stagger>
            {item.note}
          </p>
        )}

        <div data-drawer-stagger>
          <p className="drawer-section-label">Technology &amp; Topics</p>
          <p className="topic-line" style={{ color: 'var(--ink-silver)', lineHeight: 1.8 }}>
            {item.stack.join(' · ')}
          </p>
        </div>

        <div className="drawer-actions" data-drawer-stagger>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              {item.hasNightShiftLab ? 'Play NightShift' : 'Open Live Demo'}{' '}
              <ArrowUpRight size={16} />
            </a>
          )}
          {item.repoUrl && (
            <a href={item.repoUrl} target="_blank" rel="noreferrer" className="btn-quiet">
              GitHub Repository <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
