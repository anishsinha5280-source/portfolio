import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_ENTRIES, ROBO_REBELLION } from '../data/portfolio';
import { assetUrl } from '../utils/asset';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { NetworkTopologyDiagram } from './Diagrams';

export function ResearchAndConcepts() {
  return (
    <>
      <section
        id="research"
        className="research-section"
        aria-labelledby="research-heading"
        data-ground-stop="#0C1217"
      >
        <div className="shell">
          <div className="section-rule">
            <span className="section-rule__meta">Research &amp; Experiments</span>
            <span className="section-rule__meta tabular">Separated from shipped builds</span>
          </div>

          <div className="research-header" style={{ marginTop: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
            <h2 id="research-heading" className="research-header__title" data-split-reveal>
              Active <em>Inquiry</em>
            </h2>
            <p className="research-header__lead">
              Network architectures, privacy evaluations, and controlled security experiments —
              kept visibly separate from finished software so maturity stays honest.
            </p>
          </div>

          <div className="research-list">
            {RESEARCH_ENTRIES.map((entry) => (
              <article key={entry.id} className="research-item" data-reveal-block>
                <span className="research-item__code tabular">{entry.code}</span>
                <div>
                  <div className="research-item__head">
                    <h3 className="research-item__title">{entry.title}</h3>
                    <span className="stamp stamp--research">{entry.maturityLabel}</span>
                  </div>
                  <p className="research-item__summary">{entry.summary}</p>
                  <ul className="research-item__points">
                    {entry.focus.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {entry.hasTopology && <NetworkTopologyDiagram />}

                  <div className="research-item__foot">
                    <span className="topic-line">{entry.topics.join(' · ')}</span>
                    {entry.repoUrl && (
                      <a
                        href={entry.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-link"
                        data-cursor="REPO ↗"
                      >
                        View repository <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                  <p className="evidence-note">{entry.evidenceNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="concept-section"
        aria-labelledby="concept-heading"
        data-ground-stop="#0C1014"
      >
        <div className="shell">
          <div className="section-rule">
            <span className="section-rule__meta">Game Concept Notebook</span>
            <span className="section-rule__meta">Unbuilt · Pre-production</span>
          </div>

          <div className="concept-frame optical-frame" data-concept-aperture>
            <img
              src={assetUrl(ROBO_REBELLION.image)}
              alt={ROBO_REBELLION.imageAlt}
              className="concept-frame__img"
              loading="lazy"
              data-concept-img
            />
            <AtmosphereCanvas variant="mist" />
            <div className="concept-frame__veil" aria-hidden="true" />
          </div>

          <div className="concept-copy" data-reveal-block>
            <div>
              <div style={{ marginBottom: '0.8rem' }}>
                <span className="stamp stamp--concept">{ROBO_REBELLION.maturityLabel}</span>
              </div>
              <h2 id="concept-heading" className="concept-copy__title" data-split-reveal>
                Robo <em>Rebellion</em>
              </h2>
            </div>
            <div>
              <p className="concept-copy__prose">{ROBO_REBELLION.summary}</p>
              <p className="concept-copy__note">{ROBO_REBELLION.statusNote}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
