import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { NIGHTSHIFT } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

type Mood = 'morning' | 'dusk' | 'night';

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
  const [mood, setMood] = useState<Mood>('dusk');
  const [beatIndex, setBeatIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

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
    window.addEventListener('nightshift:beat', onBeat);
    return () => window.removeEventListener('nightshift:beat', onBeat);
  }, []);

  const currentBeat = STORY_BEATS[beatIndex] ?? STORY_BEATS[0];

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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.7rem' }}>
            <span className="stamp stamp--shipped">{NIGHTSHIFT.maturityLabel}</span>
            <span className="section-rule__meta tabular">Featured Build · {NIGHTSHIFT.year}</span>
          </div>
          <h2 id="nightshift-heading" className="nightshift-stage__title">
            {NIGHTSHIFT.title} <em>Vice Bay</em>
          </h2>
        </div>

        <div className="mood-switch" role="group" aria-label="Preview lighting mood">
          {(['morning', 'dusk', 'night'] as Mood[]).map((option) => (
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
          <div className="nightshift-frame optical-frame" data-nightshift-aperture>
            <img
              src={assetUrl(isMobile ? NIGHTSHIFT.mobileImage : NIGHTSHIFT.desktopImage)}
              alt="Vice Bay coastal skyline at dusk from NightShift with the Volterra GT sports coupe on wet asphalt"
              className={`nightshift-frame__img is-${mood}`}
              data-nightshift-img
            />
            <div className={`nightshift-frame__tint is-${mood}`} aria-hidden="true" />
          </div>

          <div className="nightshift-frame__hud">
            <div>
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
          <p className="manifesto__prose" style={{ fontSize: '0.96rem', marginBottom: '1rem' }}>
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
          <a
            href={NIGHTSHIFT.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Play NightShift <ArrowUpRight size={16} strokeWidth={1.8} />
          </a>
          <a
            href={NIGHTSHIFT.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-quiet"
          >
            Source Code <ArrowUpRight size={16} strokeWidth={1.7} />
          </a>
          <button type="button" className="btn-quiet" onClick={onOpenDossier}>
            <FileText size={16} strokeWidth={1.7} />
            Specs
          </button>
        </div>
      </div>
    </section>
  );
}
