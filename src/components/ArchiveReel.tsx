import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHIPPED_PROJECTS, type ProjectEntry } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

interface ArchiveReelProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export function ArchiveReel({ onSelectProject }: ArchiveReelProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onPlate = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === 'number') setActiveIndex(idx);
    };
    window.addEventListener('archive:plate', onPlate);
    return () => window.removeEventListener('archive:plate', onPlate);
  }, []);

  const total = String(SHIPPED_PROJECTS.length).padStart(2, '0');
  const current = String(activeIndex).padStart(2, '0');

  const jumpToPlate = (idx: number) => {
    window.dispatchEvent(new CustomEvent('archive:jump', { detail: idx }));
  };

  return (
    <section
      id="work"
      className="archive-section"
      aria-labelledby="archive-heading"
      data-ground-stop="#0D0E11"
    >
      <div className="shell archive-header">
        <div>
          <h2 id="archive-heading" className="archive-header__title" data-split-reveal>
            Selected <em>Builds</em>
          </h2>
          <p className="manifesto__prose" style={{ marginTop: '0.65rem', fontSize: '0.96rem' }}>
            Shipped applications, game runtimes, and relational engines — each verified against its
            public repository. Select any plate to inspect architecture notes and links.
          </p>
        </div>

        <div className="archive-counter tabular" aria-live="polite">
          {isDesktop ? (
            <>
              PLATE <strong>{current}</strong> / {total}
            </>
          ) : (
            <>
              <strong>{total}</strong> BUILDS
            </>
          )}
        </div>
      </div>

      <div className="archive-viewport" data-archive-viewport>
        <div className="archive-track" data-archive-track>
          {SHIPPED_PROJECTS.map((project, idx) => {
            const focused = !isDesktop || activeIndex === idx + 1;
            return (
              <button
                key={project.id}
                type="button"
                className={`plate-card ${focused ? 'is-focused' : 'is-dimmed'}`}
                onClick={() => onSelectProject(project)}
                data-cursor="INSPECT"
                aria-label={`Open dossier for ${project.title}: ${project.subtitle}`}
                onPointerMove={(e) => {
                  const media = e.currentTarget.querySelector<HTMLElement>('.plate-card__sheen');
                  if (!media) return;
                  const rect = media.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  media.style.background = `radial-gradient(360px circle at ${x}% ${y}%, rgba(255, 212, 152, 0.2), transparent 62%)`;
                }}
                onPointerLeave={(e) => {
                  const media = e.currentTarget.querySelector<HTMLElement>('.plate-card__sheen');
                  if (media) media.style.background = 'none';
                }}
              >
                <div className="plate-card__top">
                  <span className="plate-card__num tabular">PLATE {project.plate}</span>
                  <span
                    className={`stamp ${
                      project.maturity === 'academic' ? 'stamp--academic' : 'stamp--shipped'
                    }`}
                  >
                    {project.maturityLabel}
                  </span>
                </div>

                <span className="plate-card__media optical-frame">
                  <img
                    src={assetUrl(project.image)}
                    alt={project.imageAlt}
                    className="plate-card__img"
                    loading="lazy"
                    data-plate-img
                  />
                  <span className="plate-card__sheen" aria-hidden="true" />
                </span>

                <div className="plate-card__body">
                  <div className="plate-card__title-row">
                    <h3 className="plate-card__title">{project.title}</h3>
                    <span className="plate-card__year tabular">{project.year}</span>
                  </div>
                  <p className="plate-card__subtitle">{project.subtitle}</p>
                  <p className="plate-card__summary">{project.summary}</p>
                </div>

                <div className="plate-card__foot">
                  <span className="plate-card__stack">{project.stack.slice(0, 4).join(' · ')}</span>
                  <span className="plate-card__cta">
                    Inspect dossier <ArrowUpRight size={15} strokeWidth={1.7} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {isDesktop && (
        <div className="shell archive-scrub" aria-label="Jump to project plate">
          {SHIPPED_PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={`archive-scrub__btn ${activeIndex === idx + 1 ? 'is-active' : ''}`}
              onClick={() => jumpToPlate(idx)}
              aria-current={activeIndex === idx + 1 ? 'step' : undefined}
            >
              <span className="tabular">{project.plate}</span>
              <span>{project.title}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
