import { OWNER } from '../data/portfolio';

const DISCIPLINES = [
  {
    num: '01',
    title: 'Interactive 3D & Games',
    desc: 'WebGL 2 shaders, city driving physics, procedural wave survival, and Godot 4 runtimes.',
  },
  {
    num: '02',
    title: 'Software & Developer Tools',
    desc: 'Client-side AST static analysis, React 19 interfaces, TypeScript architectures, and full-stack auth.',
  },
  {
    num: '03',
    title: 'Relational Systems',
    desc: 'Normalized T-SQL and PostgreSQL schemas enforcing locking, grid capacity, and atomic transactions.',
  },
  {
    num: '04',
    title: 'Security Research',
    desc: 'Risk-budgeted triage, fuzzy signature matching, VLAN access modeling, and privacy-focused OSINT study.',
  },
];

export function Manifesto() {
  return (
    <section className="manifesto" aria-labelledby="manifesto-heading" data-ground-stop="#0B0C0E">
      <div className="shell">
        <div className="section-rule">
          <span className="section-rule__meta">Practice Overview</span>
          <span className="section-rule__meta tabular">01 — 04</span>
        </div>

        <h2
          id="manifesto-heading"
          className="manifesto__statement"
          style={{ marginTop: 'clamp(2.2rem, 5vw, 3.8rem)' }}
          data-split-reveal
        >
          Engineering discipline meets <em>cinematic</em> restraint.
        </h2>

        <div className="manifesto__grid">
          <div data-reveal-block>
            <p className="manifesto__prose">
              A curated monograph of working software, real-time 3D worlds, transactional data
              engines, and controlled cybersecurity experiments. Every shipped build links directly
              to live code or its public repository; ongoing studies and unbuilt concepts remain
              distinctly labeled.
            </p>
            <p className="manifesto__prose" style={{ marginTop: '1rem' }}>
              {OWNER.approach}
            </p>
            <p className="manifesto__motto">{OWNER.motto}</p>
          </div>

          <ul className="discipline-list" aria-label="Core disciplines" data-reveal-list>
            {DISCIPLINES.map((item) => (
              <li key={item.num} className="discipline-list__row">
                <span className="discipline-list__num tabular">{item.num}</span>
                <div>
                  <h3 className="discipline-list__title">{item.title}</h3>
                  <p className="discipline-list__desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
