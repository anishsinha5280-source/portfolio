import { useState } from 'react';
import { TOPOLOGY_NODES } from '../data/portfolio';

export function NetworkTopologyDiagram() {
  const [selectedId, setSelectedId] = useState<string>('gateway');
  const active = TOPOLOGY_NODES.find((n) => n.id === selectedId) ?? TOPOLOGY_NODES[3];

  const links: [string, string][] = [
    ['labs', 'gateway'],
    ['faculty', 'gateway'],
    ['students', 'gateway'],
    ['gateway', 'servers'],
    ['gateway', 'inspect'],
  ];

  const nodeById = (id: string) => TOPOLOGY_NODES.find((n) => n.id === id)!;

  return (
    <div className="topology-wrap">
      <svg
        viewBox="0 0 680 320"
        className="topology-svg"
        role="img"
        aria-label="Adaptive University Research Network VLAN topology diagram"
      >
        {links.map(([fromId, toId]) => {
          const a = nodeById(fromId);
          const b = nodeById(toId);
          const activeLink = selectedId === fromId || selectedId === toId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={activeLink ? '#6B9AB4' : 'rgba(239,235,227,0.18)'}
              strokeWidth={activeLink ? 2 : 1.2}
              strokeDasharray={fromId === 'students' ? '5 4' : undefined}
            />
          );
        })}

        {TOPOLOGY_NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <g
              key={node.id}
              className="topology-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`Inspect ${node.label} (${node.zone})`}
              onClick={() => setSelectedId(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(node.id);
                }
              }}
            >
              <rect
                x={node.x - 76}
                y={node.y - 26}
                width="152"
                height="52"
                rx="1"
                fill={isSelected ? 'rgba(107, 154, 180, 0.22)' : '#0E1419'}
                stroke={isSelected ? '#6B9AB4' : 'rgba(239,235,227,0.28)'}
                strokeWidth={isSelected ? 1.8 : 1}
              />
              <text
                x={node.x}
                y={node.y - 5}
                textAnchor="middle"
                fill={isSelected ? '#EFEBE3' : '#6B9AB4'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="0.08em"
              >
                {node.zone}
              </text>
              <text
                x={node.x}
                y={node.y + 13}
                textAnchor="middle"
                fill="#EFEBE3"
                fontFamily="Schibsted Grotesk, sans-serif"
                fontSize="13"
                fontWeight="500"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="topology-detail" aria-live="polite">
        <span className="topology-detail__zone tabular">{active.zone}</span>
        <h4 className="topology-detail__title">{active.label}</h4>
        <p className="topology-detail__desc">{active.description}</p>
        <p className="evidence-note" style={{ marginTop: '0.9rem' }}>
          Select any node to inspect zone role and policy boundary.
        </p>
      </div>
    </div>
  );
}

export function ProjectSchematic({
  type,
}: {
  type: 'deadcode' | 'cyber-roi' | 'gridsync' | 'neon-rift' | 'campuspass' | 'moc2';
}) {
  if (type === 'deadcode') {
    return (
      <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="DeadCode analysis pipeline">
        {['Parse AST', 'Entry Trace', 'Tarjan SCC', 'Health Score'].map((step, i) => {
          const x = 16 + i * 136;
          return (
            <g key={step}>
              <rect x={x} y="34" width="114" height="58" fill="#121418" stroke={i === 2 ? '#E2984A' : 'rgba(239,235,227,0.28)'} />
              <text x={x + 57} y="59" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
                0{i + 1}
              </text>
              <text x={x + 57} y="78" textAnchor="middle" fill="#EFEBE3" fontFamily="Schibsted Grotesk, sans-serif" fontSize="12">
                {step}
              </text>
              {i < 3 && <line x1={x + 114} y1="63" x2={x + 136} y2="63" stroke="rgba(226,152,74,0.65)" strokeWidth="1.4" />}
            </g>
          );
        })}
        <text x="280" y="122" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
          Browser-local pipeline · zero server uploads · 2D &amp; 3D dependency lattice
        </text>
      </svg>
    );
  }

  if (type === 'cyber-roi') {
    return (
      <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="Cyber-ROI signal inputs">
        {['CVSS', 'EPSS', 'KEV', 'Asset', 'Exposure', 'Fix Hours'].map((sig, i) => {
          const x = 14 + i * 90;
          return (
            <g key={sig}>
              <rect x={x} y="24" width="80" height="44" fill="#121418" stroke="rgba(239,235,227,0.24)" />
              <text x={x + 40} y="51" textAnchor="middle" fill="#EFEBE3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                {sig}
              </text>
              <line x1={x + 40} y1="68" x2="280" y2="96" stroke="rgba(226,152,74,0.4)" />
            </g>
          );
        })}
        <rect x="176" y="96" width="208" height="32" fill="#1A1510" stroke="#E2984A" />
        <text x="280" y="116" textAnchor="middle" fill="#E2984A" fontFamily="JetBrains Mono, monospace" fontSize="10">
          RISK REDUCTION / HOUR
        </text>
      </svg>
    );
  }

  if (type === 'gridsync') {
    return (
      <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="GridSync relational hierarchy">
        {['Substation', 'Station', 'ChargerBay', 'Session', 'Invoice'].map((entity, i) => {
          const x = 14 + i * 108;
          return (
            <g key={entity}>
              <rect x={x} y="38" width="94" height="50" fill="#121418" stroke={i === 0 || i === 3 ? '#E2984A' : 'rgba(239,235,227,0.26)'} />
              <text x={x + 47} y="67" textAnchor="middle" fill="#EFEBE3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                {entity}
              </text>
              {i < 4 && <line x1={x + 94} y1="63" x2={x + 108} y2="63" stroke="rgba(226,152,74,0.65)" strokeWidth="1.4" />}
            </g>
          );
        })}
        <text x="280" y="118" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
          13 T-SQL entities · 4 enforcement triggers · 9 stored procedures
        </text>
      </svg>
    );
  }

  if (type === 'neon-rift') {
    return (
      <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="Neon Rift runtime loop">
        {['FSM State', 'Wave Formula', 'AI Archetypes', 'Object Pool (560)'].map((item, i) => {
          const x = 16 + i * 136;
          return (
            <g key={item}>
              <rect x={x} y="38" width="120" height="52" fill="#121418" stroke={i === 3 ? '#E2984A' : 'rgba(239,235,227,0.26)'} />
              <text x={x + 60} y="68" textAnchor="middle" fill="#EFEBE3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                {item}
              </text>
              {i < 3 && <line x1={x + 120} y1="64" x2={x + 136} y2="64" stroke="rgba(226,152,74,0.6)" />}
            </g>
          );
        })}
        <text x="280" y="118" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
          Godot 4 desktop &amp; React/Canvas web parity · 8 synthesized PCM SFX
        </text>
      </svg>
    );
  }

  if (type === 'campuspass') {
    return (
      <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="CampusPass atomic ticketing flow">
        {['FOR UPDATE Seat', 'HS256 JWT QR', 'Email Dispatch', 'Atomic Gate Scan'].map((item, i) => {
          const x = 16 + i * 136;
          return (
            <g key={item}>
              <rect x={x} y="38" width="120" height="52" fill="#121418" stroke={i === 1 || i === 3 ? '#E2984A' : 'rgba(239,235,227,0.26)'} />
              <text x={x + 60} y="68" textAnchor="middle" fill="#EFEBE3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                {item}
              </text>
              {i < 3 && <line x1={x + 120} y1="64" x2={x + 136} y2="64" stroke="rgba(226,152,74,0.6)" />}
            </g>
          );
        })}
        <text x="280" y="118" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
          Unique check-in index guarantees one signed ticket = one gate entry
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 560 140" className="topology-svg" role="img" aria-label="Hybrid malware signature matching tiers">
      {['Byte Input', 'Tier 1: Aho-Corasick', 'Tier 2: k+1 Seeds', 'Banded DP'].map((item, i) => {
        const x = 16 + i * 136;
        return (
          <g key={item}>
            <rect x={x} y="38" width="120" height="52" fill="#121418" stroke={i === 2 ? '#6B9AB4' : 'rgba(239,235,227,0.26)'} />
            <text x={x + 60} y="68" textAnchor="middle" fill="#EFEBE3" fontFamily="JetBrains Mono, monospace" fontSize="10">
              {item}
            </text>
            {i < 3 && <line x1={x + 120} y1="64" x2={x + 136} y2="64" stroke="rgba(107,154,180,0.65)" />}
          </g>
        );
      })}
      <text x="280" y="118" textAnchor="middle" fill="#8C939E" fontFamily="JetBrains Mono, monospace" fontSize="10">
        Exact Match · Fuzzy Match (distance ≤ k) · No Match
      </text>
    </svg>
  );
}
