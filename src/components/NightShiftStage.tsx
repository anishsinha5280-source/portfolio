import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, MoveHorizontal } from 'lucide-react';
import gsap from 'gsap';
import { NIGHTSHIFT } from '../data/portfolio';
import { assetUrl } from '../utils/asset';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { Magnetic } from './Magnetic';

type Mood = 'morning' | 'dusk' | 'night' | 'split';

const STORY_BEATS = [
  {
    code: 'Beat 01 · Open City',
    copy: 'Free Roam across Vice Bay with zero timer, heading-up minimap, orbit and chase cameras, and full touch or keyboard handling.',
  },
  {
    code: 'Beat 02 · Five Runs',
    copy: 'Unlock five escalating checkpoint sprints — from First Gear on the Waterfront (90s) to The Night Shift across peak city traffic (59s).',
  },
  {
    code: 'Beat 03 · Rendering Pipeline',
    copy: 'Volterra GT clearcoat metal-flake paint shader, cascaded shadows, parallax asphalt, foliage translucency, smoke, heat haze, and WebGL 2 fallback.',
  },
];

interface NightShiftStageProps {
  onOpenDossier: () => void;
}

export function NightShiftStage({ onOpenDossier }: NightShiftStageProps) {
  const [mood, setMood] = useState<Mood>('split');
  const [splitPos, setSplitPos] = useState(52);
  const [beatIndex, setBeatIndex] = useState(0);
  const [pinProgress, setPinProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const frameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onBeat = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === 'number' && idx >= 0 && idx < STORY_BEATS.length) {
        setBeatIndex(idx);
      }
    };
    const onProg = (e: Event) => {
      const val = (e as CustomEvent<number>).detail;
      if (typeof val === 'number') setPinProgress(val);
    };
    window.addEventListener('nightshift:beat', onBeat);
    window.addEventListener('nightshift:progress', onProg);
    return () => {
      window.removeEventListener('nightshift:beat', onBeat);
      window.removeEventListener('nightshift:progress', onProg);
    };
  }, []);

  const updateSplitFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.max(8, Math.min(92, pct)));
  };

  const handleFramePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    if (draggingRef.current && mood === 'split') {
      updateSplitFromClientX(e.clientX);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.pointerType !== 'mouse' || isMobile) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: nx * 4.5,
      rotateX: ny * -3.5,
      transformPerspective: 1300,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(640px circle at ${(nx + 0.5) * 100}% ${(ny + 0.5) * 100}%, rgba(255, 224, 180, 0.14), transparent 55%)`;
    }
  };

  const handleFramePointerLeave = () => {
    draggingRef.current = false;
    const el = frameRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    if (sheenRef.current) sheenRef.current.style.background = 'none';
  };

  const currentBeat = STORY_BEATS[beatIndex] ?? STORY_BEATS[0];
  const imgSrc = assetUrl(isMobile ? NIGHTSHIFT.mobileImage : NIGHTSHIFT.desktopImage);

  return (
    <section
      id="nightshift"
      className="nightshift-section"
      aria-labelledby="nightshift-heading"
      data-ground-stop="#19100C"
    >
      <img
        src={assetUrl(NIGHTSHIFT.skyImage)}
        alt=""
        aria-hidden="true"
        className="nightshift-bg-sky"
        loading="lazy"
      />

      <div className="shell nightshift-stage__head">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
            <span className="stamp stamp--shipped">{NIGHTSHIFT.maturityLabel}</span>
            <span className="section-rule__meta tabular">Featured Build · {NIGHTSHIFT.year}</span>
          </div>
          <h2 id="nightshift-heading" className="nightshift-stage__title" data-split-reveal>
            {NIGHTSHIFT.title} <em>Vice Bay</em>
          </h2>
        </div>

        <div className="mood-switch" role="group" aria-label="Preview lighting mood">
          {(['morning', 'dusk', 'night', 'split'] as Mood[]).map((option) => (
            <button
              key={option}
              type="button"
              className={`mood-switch__btn ${mood === option ? 'is-active' : ''}`}
              aria-pressed={mood === option}
              onClick={() => setMood(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="shell" style={{ width: '100%' }}>
        <div className="nightshift-media-shell">
          <div
            ref={frameRef}
            className={`nightshift-frame optical-frame ${mood === 'split' ? 'is-split' : ''}`}
            data-nightshift-aperture
            data-cursor={mood === 'split' ? 'SLIDE' : 'INSPECT'}
            onPointerMove={handleFramePointerMove}
            onPointerLeave={handleFramePointerLeave}
            onPointerDown={(e) => {
              if (mood !== 'split') return;
              draggingRef.current = true;
              updateSplitFromClientX(e.clientX);
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={(e) => {
              draggingRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
          >
            {/* Base layer (full frame for single mood, or Night right-half for Split) */}
            <img
              src={imgSrc}
              alt="Vice Bay coastal skyline at dusk from NightShift with the Volterra GT sports coupe on wet asphalt"
              className={`nightshift-frame__img is-${mood === 'split' ? 'night' : mood}`}
              data-nightshift-img
              draggable={false}
            />
            <div
              className={`nightshift-frame__tint is-${mood === 'split' ? 'night' : mood}`}
              aria-hidden="true"
            />

            {/* Split exposure overlay: Morning left side clipped live */}
            {mood === 'split' && (
              <>
                <div
                  className="nightshift-split-layer"
                  style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                  aria-hidden="true"
                >
                  <img
                    src={imgSrc}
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
                    if (e.key === 'ArrowLeft') setSplitPos((p) => Math.max(8, p - 4));
                    if (e.key === 'ArrowRight') setSplitPos((p) => Math.min(92, p + 4));
                  }}
                >
                  <span className="nightshift-divider__handle">
                    <MoveHorizontal size={14} strokeWidth={2} />
                  </span>
                </div>

                <span className="nightshift-split-tag nightshift-split-tag--left" aria-hidden="true">
                  Morning
                </span>
                <span className="nightshift-split-tag nightshift-split-tag--right" aria-hidden="true">
                  Night
                </span>
              </>
            )}

            <AtmosphereCanvas variant="nightshift" mood={mood} />
            <div ref={sheenRef} className="nightshift-frame__sheen" aria-hidden="true" />

            <div className="nightshift-progress" aria-hidden="true">
              <div
                className="nightshift-progress__fill"
                style={{ transform: `scaleX(${Math.max(0.06, pinProgress)})` }}
              />
            </div>
          </div>

          <div className="nightshift-frame__hud">
            <div key={currentBeat.code} className="beat-transition">
              <span className="nightshift-beat-label tabular">{currentBeat.code}</span>
              <p className="nightshift-beat-copy">{currentBeat.copy}</p>
            </div>
            <div className="nightshift-beat-dots" aria-label="Storybeat navigation">
              {STORY_BEATS.map((beat, i) => (
                <button
                  key={beat.code}
                  type="button"
                  aria-label={`Show ${beat.code}`}
                  aria-pressed={beatIndex === i}
                  onClick={() => setBeatIndex(i)}
                  className={`nightshift-beat-dot ${beatIndex === i ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="shell nightshift-details">
        <div>
          <p className="manifesto__prose" style={{ fontSize: '0.96rem', marginBottom: '0.95rem' }}>
            {NIGHTSHIFT.lead}
          </p>
          <div className="nightshift-runs" aria-label="Five NightShift checkpoint runs">
            {NIGHTSHIFT.runs.map((run) => (
              <div key={run.index} className="nightshift-run">
                <span className="nightshift-run__name">{run.name}</span>
                <span className="nightshift-run__meta tabular">
                  {run.timeSeconds}s · {run.traffic} cars
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="nightshift-actions">
          <Magnetic>
            <a
              href={NIGHTSHIFT.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              data-cursor="PLAY ↗"
            >
              Play NightShift <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={NIGHTSHIFT.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
              data-cursor="REPO ↗"
            >
              Source Code <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              className="btn-quiet"
              onClick={onOpenDossier}
              data-cursor="SPECS"
            >
              <FileText size={16} strokeWidth={1.7} />
              Specs
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
