const ITEMS = [
  'NightShift · Vice Bay',
  'Three.js · WebGL 2',
  'DeadCode · AST Lattice',
  'Cyber-ROI · Triage',
  'GridSync · T-SQL',
  'Neon Rift · Godot 4',
  'CampusPass · JWT QR',
  'OSINT & Privacy Research',
];

export function KineticTicker() {
  return (
    <div className="kinetic-ticker" aria-hidden="true" data-ticker>
      <div className="kinetic-ticker__track" data-ticker-track>
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="kinetic-ticker__item">
            <span className="kinetic-ticker__word">{item}</span>
            <span className="kinetic-ticker__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
