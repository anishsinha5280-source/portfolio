import { ArrowUpRight } from 'lucide-react';
import { NIGHTSHIFT, OWNER, TOOLKIT_GROUPS } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

export function ProfileAndColophon() {
  return (
    <>
      <section
        id="profile"
        className="profile-section"
        aria-labelledby="profile-heading"
        data-ground-stop="#0B0C0E"
      >
        <div className="profile-bg" aria-hidden="true">
          <img
            src={assetUrl('images/plate-profile.jpg')}
            alt=""
            className="profile-bg__img"
            loading="lazy"
            data-profile-parallax
          />
          <div className="profile-bg__scrim" />
        </div>

        <div className="shell profile-grid profile-content">
          <div data-reveal-block>
            <div className="section-rule" style={{ marginBottom: '2rem' }}>
              <span className="section-rule__meta">Profile &amp; Craft</span>
              <span className="section-rule__meta">VIT · Whitehats Club</span>
            </div>
            <h2 id="profile-heading" className="profile-title" data-split-reveal>
              Built in the <em>open</em>, verified by code.
            </h2>
            <p className="profile-bio">{OWNER.bio}</p>
            <p className="profile-bio" style={{ marginTop: '1rem' }}>
              Focus areas span software engineering, 3D browser graphics, relational database
              design, network security, and reproducible evaluation of AI-assisted security tools.
            </p>
          </div>

          <div className="toolkit-table" aria-label="Technical toolkit" data-reveal-block>
            {TOOLKIT_GROUPS.map((group) => (
              <div key={group.domain} className="toolkit-row">
                <div>
                  <h3 className="toolkit-row__domain">{group.domain}</h3>
                  <p className="toolkit-row__note">{group.note}</p>
                </div>
                <p className="toolkit-row__items">{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="connect" className="colophon" data-ground-stop="#0B0C0E">
        <div className="shell">
          <div className="section-rule" style={{ marginBottom: '2.5rem' }}>
            <span className="section-rule__meta">Colophon</span>
            <span className="section-rule__meta">Anish Sinha · 2026</span>
          </div>

          <h2 className="colophon__headline">
            Explore the <em>repositories</em>.
          </h2>

          <div className="colophon__actions">
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              GitHub Profile <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
            <a
              href={OWNER.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
            >
              LinkedIn <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
            <a
              href={OWNER.githubReposUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
            >
              All Repositories <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          </div>

          <div className="colophon__bar">
            <p className="colophon__credits">
              {OWNER.name} — {OWNER.studioTitle}. {NIGHTSHIFT.creditsNote} Editorial studio plates
              for the hero still-life, DeadCode, Cyber-ROI, GridSync, Neon Rift, CampusPass,
              Hybrid Signature Engine, Adaptive Network, OSINT &amp; Privacy, Pentest IDP, and Robo
              Rebellion are custom-generated visual plates representing each work without
              fabricating live screenshots or unbuilt features.
            </p>
            <span className="tabular" style={{ whiteSpace: 'nowrap' }}>
              {OWNER.motto}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
