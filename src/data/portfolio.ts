export type MaturityStage = 'shipped' | 'academic' | 'research' | 'concept';

export interface NightShiftRun {
  index: string;
  name: string;
  district: string;
  timeSeconds: number;
  traffic: number;
  detail: string;
}

export interface ProjectEntry {
  id: string;
  plate: string;
  title: string;
  subtitle: string;
  maturity: MaturityStage;
  maturityLabel: string;
  year: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  note?: string;
  diagramType: 'deadcode' | 'cyber-roi' | 'gridsync' | 'neon-rift' | 'campuspass' | 'moc2';
}

export interface ResearchEntry {
  id: string;
  code: string;
  title: string;
  maturityLabel: string;
  summary: string;
  focus: string[];
  topics: string[];
  repoUrl?: string;
  evidenceNote: string;
  hasTopology?: boolean;
}

export interface TopologyNode {
  id: string;
  label: string;
  zone: string;
  x: number;
  y: number;
  description: string;
}

export interface ToolkitGroup {
  domain: string;
  note: string;
  items: string[];
}

export const OWNER = {
  name: 'Anish Sinha',
  monogram: 'AS',
  studioTitle: 'Digital Atelier',
  roleLine: 'Computer Science & Engineering · VIT · Cybersecurity',
  motto: 'Build. Test. Understand. Improve.',
  bio: 'Second-year Computer Science and Engineering student at VIT, specializing in Cybersecurity, Junior Core Member of the Whitehats Club, and a vibe coder. My work crosses browser 3D graphics, static code analysis, transactional database design, game architecture, and controlled security research.',
  approach:
    'I learn by building working systems from first principles, testing them against real edge cases, and documenting what holds up and what remains unfinished.',
  githubUrl: 'https://github.com/anishsinha5280-source',
  githubReposUrl: 'https://github.com/anishsinha5280-source?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/anish-sinha-cybersec/',
};

export const NIGHTSHIFT = {
  title: 'NightShift',
  subtitle: 'Open-World 3D Browser Driving Game · Vice Bay',
  maturityLabel: 'Shipped',
  year: '2026',
  liveUrl: 'https://anishsinha5280-source.github.io/NightShift/',
  repoUrl: 'https://github.com/anishsinha5280-source/NightShift',
  desktopImage: 'images/nightshift-vice-bay.jpg',
  mobileImage: 'images/nightshift-vice-bay-mobile.jpg',
  skyImage: 'images/nightshift-vice-bay-sky.jpg',
  lead: 'Set across the coastal grid of Vice Bay, NightShift lets players roam without a timer or unlock five escalating checkpoint runs built directly on React, Vite, TypeScript, and Three.js WebGL 2.',
  stack: ['React 19', 'TypeScript', 'Vite', 'Three.js', 'WebGL 2', 'Tailwind CSS 4', 'GLSL'],
  renderingNotes: [
    'Volterra GT coupe with custom clearcoat metal-flake paint shader and dynamic reflections',
    'Switchable Morning, Dusk, and Night atmosphere and lighting presets in the session bar',
    'Cascaded shadows, parallax road detail, foliage translucency, smoke, heat haze, and sun rays',
    'CC0 Poly Haven photogrammetry scenery (quiver tree and rock meshes) plus PBR brick, concrete, and asphalt maps',
    'Heading-up minimap, full map toggle, orbit/chase cameras, keyboard and touch controls, plus overhead fallback if WebGL 2 is unavailable',
  ],
  runs: [
    {
      index: '01',
      name: 'First Gear',
      district: 'The Waterfront',
      timeSeconds: 90,
      traffic: 9,
      detail: 'Wide coastal boulevard run introducing handling, camera orbit, and drift rhythm.',
    },
    {
      index: '02',
      name: 'Coastal Cut',
      district: 'Neon Mile',
      timeSeconds: 79,
      traffic: 14,
      detail: 'Leaves the waterfront for tighter corner links through denser city blocks.',
    },
    {
      index: '03',
      name: 'Cross Town',
      district: 'Glass Quarter',
      timeSeconds: 72,
      traffic: 19,
      detail: 'High-speed corridor between towers demanding clean reads on cross traffic.',
    },
    {
      index: '04',
      name: 'Redline',
      district: 'West End',
      timeSeconds: 66,
      traffic: 24,
      detail: 'Busier intersections with narrower gate margins and faster pacing.',
    },
    {
      index: '05',
      name: 'The Night Shift',
      district: 'Vice Bay',
      timeSeconds: 59,
      traffic: 29,
      detail: 'Final sprint across the full map under peak traffic and tightest clock.',
    },
  ] satisfies NightShiftRun[],
  creditsNote:
    'Vehicle built over an adapted CC BY 4.0 glTF coupe mesh; road, wall, and scenery textures sourced from Poly Haven (CC0 1.0); Vice Bay backgrounds generated for NightShift.',
};

export const SHIPPED_PROJECTS: ProjectEntry[] = [
  {
    id: 'deadcode',
    plate: '01',
    title: 'DeadCode',
    subtitle: 'Codebase Archaeologist',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    category: 'Static Analysis · 3D Visualization',
    image: 'images/plate-deadcode.jpg',
    imageAlt: 'Smoked glass prisms and copper filaments arranged like a stratified architectural model on dark slate',
    summary:
      'Client-side static analyzer and scroll-driven 3D architecture visualizer that parses local repositories in the browser without uploading code to a server.',
    architecture:
      'Parses imports and exports across TypeScript, JavaScript, Python, CSS, SCSS, Vue, and Svelte files, runs reachability tracing from entrypoints, detects circular dependency loops with Tarjan’s Strongly Connected Components algorithm, and scores repository health (0–100).',
    highlights: [
      '100% browser-local folder and file parsing via Acorn and JSZip',
      'Tarjan SCC circular dependency detection with animated cycle inspection',
      'InstancedMesh 3D dependency lattice with interactive Orbit mode and 2D SVG blueprint fallback',
      'Includes nexus-runtime and ledger-core sample repositories for immediate exploration',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP', 'Acorn', 'Vitest'],
    repoUrl: 'https://github.com/anishsinha5280-source/DeadCode_Github_Visualiser',
    liveUrl: 'https://anishsinha5280-source.github.io/DeadCode_Github_Visualiser/',
    diagramType: 'deadcode',
  },
  {
    id: 'cyber-roi',
    plate: '02',
    title: 'Cyber-ROI',
    subtitle: 'Vulnerability Risk Prioritization',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    category: 'Security Engineering · Optimization',
    image: 'images/plate-cyber-roi.jpg',
    imageAlt: 'Matte anodized calibration cylinders and two illuminated brass counterweights on a dark slate grid table',
    summary:
      'Budget-aware vulnerability triage application that maximizes risk reduction per remediation hour instead of sorting solely by raw CVSS severity.',
    architecture:
      'Combines CVSS severity, EPSS exploit probability, CISA KEV status, asset criticality, internet exposure, and estimated fix hours. Side-by-side baselines compare severity-first, composite-risk, and ROI-optimized plans with explainable selection and deferral notes.',
    highlights: [
      'Multi-signal risk scoring across six engineering and exploitability inputs',
      'Six workspace views: Overview, Findings, Optimize, Plan, Insights, and Import',
      'Baseline comparisons illustrating where severity-only queues waste remediation hours',
      'Supabase authentication isolating per-user workspaces plus built-in demo dataset',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Supabase Auth'],
    repoUrl: 'https://github.com/anishsinha5280-source/Cyber-ROI-Vulnerability-Risk-Prioritization',
    liveUrl: 'https://trial2-0-ydb9.vercel.app/',
    diagramType: 'cyber-roi',
  },
  {
    id: 'gridsync',
    plate: '03',
    title: 'GridSync',
    subtitle: 'Intelligent EV Charging & Depot Management Engine',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    category: 'Database Systems · T-SQL',
    image: 'images/plate-gridsync.jpg',
    imageAlt: 'Brutalist concrete commercial EV charging depot at twilight after rain with warm canopy light',
    summary:
      'Database-driven arbitration engine balancing physical substation capacity against commercial fleet departures and retail charging reservations.',
    architecture:
      'Core relational schema authored in Microsoft SQL Server (T-SQL) spanning 13 normalized entities from Substation down to ChargerBay, FleetMission, Reservation, ChargingSession, Invoice, and Payment — reinforced by 4 triggers and 9 locking-aware stored procedures. Later extended with a PostgreSQL/Supabase migration and Vercel web interface.',
    highlights: [
      '13 T-SQL entities enforcing electrical hierarchy, tariffs, missions, and billing',
      '4 triggers preventing schedule overlap, syncing maintenance status, and enforcing substation capacity',
      '9 stored procedures including UPDLOCK/HOLDLOCK session starts and mission priority scoring',
      'Includes SQL Server test suite plus Supabase/Express web upgrade deployed on Vercel',
    ],
    stack: ['Microsoft SQL Server', 'T-SQL', 'PostgreSQL', 'Supabase', 'Node.js', 'Express'],
    repoUrl: 'https://github.com/anishsinha5280-source/Grid_Sync_EV_Charging_Station_Manager',
    liveUrl: 'https://dbms-project-trial.vercel.app',
    diagramType: 'gridsync',
  },
  {
    id: 'neon-rift',
    plate: '04',
    title: 'Neon Rift',
    subtitle: 'Dual-Target Wave Survival',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    category: 'Game Development · Godot 4',
    image: 'images/plate-neon-rift.jpg',
    imageAlt: 'Minimalist concrete room with an angled smoked-glass arcade display casting muted amber and cool slate light',
    summary:
      'Sealed top-down arena survival game built in both Godot 4 (desktop) and React/TypeScript Canvas (browser) sharing identical wave formulas and steering rules.',
    architecture:
      'Implements three enemy archetypes (Chaser, Ranger, Tank), procedural algorithmic wave scaling, seven prewarmed object pools totaling 560 entities to eliminate runtime allocation churn, an explicit finite state machine, and runtime PCM audio synthesis.',
    highlights: [
      'Three distinct AI archetypes with separation steering, strafing, and knockback resistance',
      '7 prewarmed object pools (560 entities) keeping frame pacing stable under heavy waves',
      '8 mathematically synthesized PCM sound effects with zero external audio assets',
      'Persistent scores, difficulty, and volume via user:// JSON (desktop) and localStorage (web)',
    ],
    stack: ['Godot 4', 'GDScript', 'React 19', 'TypeScript', 'HTML Canvas', 'Vite'],
    repoUrl: 'https://github.com/anishsinha5280-source/neon_rift_survival_game',
    liveUrl: 'https://neon-rift-survival-game.vercel.app',
    diagramType: 'neon-rift',
  },
  {
    id: 'campuspass',
    plate: '05',
    title: 'CampusPass',
    subtitle: 'Signed QR Event Ticketing',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    category: 'Full-Stack · Cryptography',
    image: 'images/plate-campuspass.jpg',
    imageAlt: 'Dark concrete university auditorium entrance archway sliced by a single beam of warm halogen light',
    summary:
      'Full-stack campus event platform issuing HS256 JWT-signed QR passes with transactional seat limits and single-use gate validation.',
    architecture:
      'Built on Next.js 16 and PostgreSQL with Drizzle ORM. Uses SELECT ... FOR UPDATE transactions to prevent overbooking, atomic conditional updates plus a unique index on check-in records to reject reused screenshots, and automated email delivery with Resend fallback logging.',
    highlights: [
      'Server-minted HS256 JWT payloads embedded inside event QR passes',
      'Transactional seat counting eliminating race-condition over-capacity bookings',
      'Atomic one-entry gate verification rejecting duplicate or concurrent ticket scans',
      'Automated email ticket delivery with inline and attached QR pass generation',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'JWT'],
    repoUrl: 'https://github.com/anishsinha5280-source/qr-ticketing-system',
    liveUrl: 'https://qr-ticketing-system-one.vercel.app',
    diagramType: 'campuspass',
  },
  {
    id: 'moc2',
    plate: '06',
    title: 'Hybrid Signature Engine',
    subtitle: 'Exact & Fuzzy Malware Matching',
    maturity: 'academic',
    maturityLabel: 'Academic Build',
    year: '2026',
    category: 'Algorithms · Security Research',
    image: 'images/plate-moc2.jpg',
    imageAlt: 'Macro view of layered dark silicon wafer fragments and milled aluminum plates under raking tungsten light',
    summary:
      'Academic Member 2 deliverable combining linear-time Aho-Corasick exact byte matching with Pigeonhole seed-and-extend fuzzy detection.',
    architecture:
      'Tier 1 executes a byte-level Aho-Corasick DFA for exact triage; Tier 2 splits signatures into (k+1) disjoint seeds and verifies candidate regions via banded Hamming/Levenshtein dynamic programming to classify Exact Match, Fuzzy Match, or No Match.',
    highlights: [
      'Two-tier exact + approximate byte-level signature triage architecture',
      'Configurable tolerance threshold k, similarity cutoff, and diff reporting',
      'Web dashboard transparently marks displayed metrics as supplied faculty audit summary',
    ],
    stack: ['Python', 'TypeScript', 'Three.js', 'Vite', 'YARA'],
    repoUrl: 'https://github.com/anishsinha5280-source/moc2',
    liveUrl: 'https://moc2-two.vercel.app',
    note: 'Team academic deliverable (Member 2 module: fuzzy matching, byte distance, and evaluation).',
    diagramType: 'moc2',
  },
];

export const RESEARCH_ENTRIES: ResearchEntry[] = [
  {
    id: 'adaptive-network',
    code: 'RES-01',
    title: 'Adaptive University Research Network',
    maturityLabel: 'Architecture Study',
    summary:
      'A network-security concept connecting university labs, faculty, students, and internal servers across segmented VLANs — pairing routing, ACLs, and firewall policies with context-aware access rules verified via packet capture.',
    focus: [
      'Isolate research labs, faculty offices, student endpoints, and core servers into distinct VLAN segments',
      'Enforce directional ACLs and firewall policies based on role and network zone context',
      'Validate routing boundaries and packet behavior inside Wireshark lab captures',
    ],
    topics: ['VLANs', 'IP Addressing', 'Routing', 'ACLs', 'Firewalls', 'Wireshark'],
    evidenceNote: 'Design study and concept documentation; no standalone public repository published.',
    hasTopology: true,
  },
  {
    id: 'osint-research',
    code: 'RES-02',
    title: 'AI-Assisted OSINT, Privacy & Law',
    maturityLabel: 'Research in Progress',
    summary:
      'Ongoing inquiry examining how AI-assisted collection and correlation of publicly available information changes privacy exposure, persistent monitoring risks, and how existing legal and ethical frameworks respond.',
    focus: [
      'Mapping how automated correlation shifts public data from isolated fragments to persistent profiles',
      'Evaluating responsible collection boundaries and minimization principles',
      'Reviewing privacy and legal-framework gaps around AI-assisted profiling',
    ],
    topics: ['OSINT', 'Privacy Analysis', 'Responsible Data Use', 'Legal & Ethical Frameworks'],
    evidenceNote: 'Active literature and framework study; findings and standalone repository not yet published.',
  },
  {
    id: 'automated-pentesting',
    code: 'RES-03',
    title: 'Automated Pentesting Evaluation Framework',
    maturityLabel: 'Lab Fork · Evaluation',
    summary:
      'Python evaluation framework (forked team repository) for running and auditing LLM-driven penetration-testing agents inside isolated benchmark environments with deterministic mock testing and strict verification records.',
    focus: [
      'Structured agent controller with action validation, execution budgets, cancellation, and cleanup',
      'Adapters for controlled benchmark environments (ICSSIM, WebExploitBench, PostExploitBench, ARGUS)',
      '13 completed mock trials published; zero live benchmark trials claimed in the committed aggregate',
    ],
    topics: ['Python', 'LiteLLM', 'Docker Isolation', 'Reproducible Evaluation'],
    repoUrl: 'https://github.com/anishsinha5280-source/Innovative-Design-Project---Automated-Pentesting-',
    evidenceNote:
      'Forked repository. Published experiment log records mock trials only (live trials: 0); full lab assets remain excluded from Git.',
  },
];

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'labs',
    label: 'Research Labs',
    zone: 'VLAN 10',
    x: 110,
    y: 66,
    description: 'Isolated lab workstations running controlled experiments; denied lateral access to student hosts.',
  },
  {
    id: 'faculty',
    label: 'Faculty Zone',
    zone: 'VLAN 20',
    x: 110,
    y: 162,
    description: 'Authenticated department endpoints permitted scoped read/write routes to approved research servers.',
  },
  {
    id: 'students',
    label: 'Student Net',
    zone: 'VLAN 30',
    x: 110,
    y: 258,
    description: 'General campus endpoints restricted to public services and designated course resources.',
  },
  {
    id: 'gateway',
    label: 'Policy ACL & Firewall',
    zone: 'GATEWAY',
    x: 345,
    y: 162,
    description: 'Inter-VLAN routing boundary applying context-aware access rules and egress restrictions.',
  },
  {
    id: 'servers',
    label: 'Core Servers',
    zone: 'VLAN 40',
    x: 565,
    y: 102,
    description: 'Protected internal compute, dataset, and authentication services reachable strictly via explicit ACLs.',
  },
  {
    id: 'inspect',
    label: 'Wireshark Audit',
    zone: 'VERIFY',
    x: 565,
    y: 222,
    description: 'Packet-level inspection point verifying blocked flows, routing behavior, and policy enforcement.',
  },
];

export const ROBO_REBELLION = {
  title: 'Robo Rebellion',
  maturityLabel: 'Early Concept',
  category: 'RPG Game Concept · Unbuilt',
  image: 'images/plate-robo-rebellion.jpg',
  imageAlt: 'Solitary weathered industrial bipedal robot standing in a misty brutalist concrete courtyard lit by one warm sodium lamp',
  summary:
    'An early-stage RPG game concept exploring the premise of its title inside the atelier notebook. No public repository, playable build, finalized character roster, or locked gameplay specification exists yet.',
  statusNote:
    'Intentionally listed under Concepts rather than Shipped Work — zero fabricated screenshots, release windows, or mechanics.',
};

export type DeckDiscipline = 'all' | 'games' | 'web-3d' | 'systems' | 'security' | 'research' | 'concept';

export interface DeckItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  maturity: MaturityStage;
  maturityLabel: string;
  year: string;
  disciplines: Exclude<DeckDiscipline, 'all'>[];
  tags: string[];
  image: string;
  imageAlt: string;
  accentHex: string;
  glowRgba: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  note?: string;
  hasNightShiftLab?: boolean;
  hasTopology?: boolean;
  diagramType?: 'deadcode' | 'cyber-roi' | 'gridsync' | 'neon-rift' | 'campuspass' | 'moc2';
}

export const DECK_FILTERS: { id: DeckDiscipline; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'games', label: 'Games' },
  { id: 'web-3d', label: '3D & Web' },
  { id: 'systems', label: 'Systems' },
  { id: 'security', label: 'Security' },
  { id: 'research', label: 'Research' },
  { id: 'concept', label: 'Concept' },
];

export const DECK_ITEMS: DeckItem[] = [
  {
    id: 'nightshift',
    code: '001',
    title: 'NightShift',
    subtitle: 'Open-World 3D Driving Game',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['games', 'web-3d'],
    tags: ['3D', 'Games'],
    image: 'images/nightshift-vice-bay-mobile.jpg',
    imageAlt: 'NightShift Vice Bay portrait skyline at dusk with the Volterra GT sports coupe on wet asphalt',
    accentHex: '#E07B4A',
    glowRgba: 'rgba(214, 92, 62, 0.28)',
    summary:
      'Set across the coastal grid of Vice Bay — Free Roam plus five escalating checkpoint runs built with React, Vite, TypeScript, and Three.js WebGL 2.',
    architecture: NIGHTSHIFT.lead,
    highlights: NIGHTSHIFT.renderingNotes,
    stack: NIGHTSHIFT.stack,
    repoUrl: NIGHTSHIFT.repoUrl,
    liveUrl: NIGHTSHIFT.liveUrl,
    hasNightShiftLab: true,
  },
  {
    id: 'deadcode',
    code: '002',
    title: 'DeadCode',
    subtitle: 'Codebase Archaeologist',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['web-3d', 'systems'],
    tags: ['3D', 'AST'],
    image: 'images/plate-deadcode.jpg',
    imageAlt: 'Smoked glass prisms and copper filaments arranged like a stratified architectural model on dark slate',
    accentHex: '#D98C4E',
    glowRgba: 'rgba(217, 140, 78, 0.24)',
    summary:
      'Browser-local static analyzer and 3D architecture visualizer exposing dead files, unused exports, and Tarjan SCC circular dependencies.',
    architecture: SHIPPED_PROJECTS[0].architecture,
    highlights: SHIPPED_PROJECTS[0].highlights,
    stack: SHIPPED_PROJECTS[0].stack,
    repoUrl: SHIPPED_PROJECTS[0].repoUrl,
    liveUrl: SHIPPED_PROJECTS[0].liveUrl,
    diagramType: 'deadcode',
  },
  {
    id: 'cyber-roi',
    code: '003',
    title: 'Cyber-ROI',
    subtitle: 'Vulnerability Risk Prioritization',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['security', 'web-3d'],
    tags: ['Security', 'Web'],
    image: 'images/plate-cyber-roi.jpg',
    imageAlt: 'Matte anodized calibration cylinders and two illuminated brass counterweights on a dark slate grid table',
    accentHex: '#E2A64F',
    glowRgba: 'rgba(226, 166, 79, 0.24)',
    summary:
      'Budget-aware vulnerability triage maximizing risk reduction per remediation hour across CVSS, EPSS, KEV, criticality, and exposure signals.',
    architecture: SHIPPED_PROJECTS[1].architecture,
    highlights: SHIPPED_PROJECTS[1].highlights,
    stack: SHIPPED_PROJECTS[1].stack,
    repoUrl: SHIPPED_PROJECTS[1].repoUrl,
    liveUrl: SHIPPED_PROJECTS[1].liveUrl,
    diagramType: 'cyber-roi',
  },
  {
    id: 'gridsync',
    code: '004',
    title: 'GridSync',
    subtitle: 'EV Charging & Depot Engine',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['systems'],
    tags: ['T-SQL', 'Systems'],
    image: 'images/plate-gridsync.jpg',
    imageAlt: 'Brutalist concrete commercial EV charging depot at twilight after rain with warm canopy light',
    accentHex: '#6D9BB8',
    glowRgba: 'rgba(92, 138, 174, 0.24)',
    summary:
      'Relational arbitration engine balancing substation grid capacity with commercial fleet departures — 13 T-SQL entities, 4 triggers, and 9 procedures.',
    architecture: SHIPPED_PROJECTS[2].architecture,
    highlights: SHIPPED_PROJECTS[2].highlights,
    stack: SHIPPED_PROJECTS[2].stack,
    repoUrl: SHIPPED_PROJECTS[2].repoUrl,
    liveUrl: SHIPPED_PROJECTS[2].liveUrl,
    diagramType: 'gridsync',
  },
  {
    id: 'neon-rift',
    code: '005',
    title: 'Neon Rift',
    subtitle: 'Wave Survival Arena',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['games'],
    tags: ['Godot 4', 'Canvas'],
    image: 'images/plate-neon-rift.jpg',
    imageAlt: 'Minimalist concrete room with an angled smoked-glass arcade display casting muted amber and cool slate light',
    accentHex: '#E08E62',
    glowRgba: 'rgba(218, 128, 86, 0.25)',
    summary:
      'Dual-target arcade survival in Godot 4 and React Canvas — 3 enemy archetypes, 7 prewarmed object pools (560 entities), and runtime PCM audio.',
    architecture: SHIPPED_PROJECTS[3].architecture,
    highlights: SHIPPED_PROJECTS[3].highlights,
    stack: SHIPPED_PROJECTS[3].stack,
    repoUrl: SHIPPED_PROJECTS[3].repoUrl,
    liveUrl: SHIPPED_PROJECTS[3].liveUrl,
    diagramType: 'neon-rift',
  },
  {
    id: 'campuspass',
    code: '006',
    title: 'CampusPass',
    subtitle: 'Signed QR Event Ticketing',
    maturity: 'shipped',
    maturityLabel: 'Shipped',
    year: '2026',
    disciplines: ['systems', 'security'],
    tags: ['Next.js', 'JWT'],
    image: 'images/plate-campuspass.jpg',
    imageAlt: 'Dark concrete university auditorium entrance archway sliced by a single beam of warm halogen light',
    accentHex: '#E2984A',
    glowRgba: 'rgba(226, 152, 74, 0.23)',
    summary:
      'Campus ticketing platform minting HS256 JWT QR passes with PostgreSQL transactional capacity enforcement and atomic one-entry gate scans.',
    architecture: SHIPPED_PROJECTS[4].architecture,
    highlights: SHIPPED_PROJECTS[4].highlights,
    stack: SHIPPED_PROJECTS[4].stack,
    repoUrl: SHIPPED_PROJECTS[4].repoUrl,
    liveUrl: SHIPPED_PROJECTS[4].liveUrl,
    diagramType: 'campuspass',
  },
  {
    id: 'moc2',
    code: '007',
    title: 'Hybrid Signature',
    subtitle: 'Exact & Fuzzy Malware Matching',
    maturity: 'academic',
    maturityLabel: 'Academic Build',
    year: '2026',
    disciplines: ['security', 'research'],
    tags: ['Security', 'Python'],
    image: 'images/plate-moc2.jpg',
    imageAlt: 'Macro view of layered dark silicon wafer fragments and milled aluminum plates under raking tungsten light',
    accentHex: '#7A9CB2',
    glowRgba: 'rgba(122, 156, 178, 0.22)',
    summary:
      'Two-tier detection engine pairing linear-time Aho-Corasick exact DFA scanning with Pigeonhole seed-and-extend fuzzy byte matching.',
    architecture: SHIPPED_PROJECTS[5].architecture,
    highlights: SHIPPED_PROJECTS[5].highlights,
    stack: SHIPPED_PROJECTS[5].stack,
    repoUrl: SHIPPED_PROJECTS[5].repoUrl,
    liveUrl: SHIPPED_PROJECTS[5].liveUrl,
    note: SHIPPED_PROJECTS[5].note,
    diagramType: 'moc2',
  },
  {
    id: 'adaptive-network',
    code: '008',
    title: 'Adaptive Network',
    subtitle: 'University Research Topology',
    maturity: 'research',
    maturityLabel: 'Architecture Study',
    year: '2026',
    disciplines: ['security', 'research'],
    tags: ['VLAN', 'Research'],
    image: 'images/plate-network.jpg',
    imageAlt: 'Smoked-slate glass partitions routing steel-blue and warm amber optical fibers through one aluminum gateway prism',
    accentHex: '#6B9AB4',
    glowRgba: 'rgba(107, 154, 180, 0.24)',
    summary:
      'Context-aware campus network concept segmenting labs, faculty, students, and core servers across VLANs, ACLs, firewalls, and Wireshark audits.',
    architecture: RESEARCH_ENTRIES[0].summary,
    highlights: RESEARCH_ENTRIES[0].focus,
    stack: RESEARCH_ENTRIES[0].topics,
    note: RESEARCH_ENTRIES[0].evidenceNote,
    hasTopology: true,
  },
  {
    id: 'osint-research',
    code: '009',
    title: 'OSINT & Privacy',
    subtitle: 'AI Correlation, Privacy & Law',
    maturity: 'research',
    maturityLabel: 'Research in Progress',
    year: '2026',
    disciplines: ['security', 'research'],
    tags: ['OSINT', 'Privacy'],
    image: 'images/plate-osint.jpg',
    imageAlt: 'Translucent dark vellum glass sheets beneath a brass optical loupe on matte slate',
    accentHex: '#B68F62',
    glowRgba: 'rgba(182, 143, 98, 0.22)',
    summary:
      'Examining how AI-assisted collection and correlation of public information alters privacy exposure, profiling risks, and legal frameworks.',
    architecture: RESEARCH_ENTRIES[1].summary,
    highlights: RESEARCH_ENTRIES[1].focus,
    stack: RESEARCH_ENTRIES[1].topics,
    note: RESEARCH_ENTRIES[1].evidenceNote,
  },
  {
    id: 'automated-pentesting',
    code: '010',
    title: 'Pentest IDP',
    subtitle: 'LLM Agent Evaluation Framework',
    maturity: 'research',
    maturityLabel: 'Lab Fork',
    year: '2026',
    disciplines: ['security', 'research'],
    tags: ['Python', 'Eval'],
    image: 'images/plate-pentest.jpg',
    imageAlt: 'Three sealed brushed-gunmetal steel test chambers inside a sunken dark basalt plinth with warm amber rim light',
    accentHex: '#7A92A8',
    glowRgba: 'rgba(122, 146, 168, 0.22)',
    summary:
      'Forked Python benchmark framework evaluating LLM-driven pentesting agents in isolated labs — 13 mock trials recorded; zero live trials claimed.',
    architecture: RESEARCH_ENTRIES[2].summary,
    highlights: RESEARCH_ENTRIES[2].focus,
    stack: RESEARCH_ENTRIES[2].topics,
    repoUrl: RESEARCH_ENTRIES[2].repoUrl,
    note: RESEARCH_ENTRIES[2].evidenceNote,
  },
  {
    id: 'robo-rebellion',
    code: '011',
    title: 'Robo Rebellion',
    subtitle: 'RPG Game Concept',
    maturity: 'concept',
    maturityLabel: 'Early Concept',
    year: 'Concept',
    disciplines: ['games', 'concept'],
    tags: ['RPG', 'Concept'],
    image: 'images/plate-robo-rebellion.jpg',
    imageAlt: 'Solitary weathered industrial bipedal robot standing in a misty brutalist concrete courtyard lit by one warm sodium lamp',
    accentHex: '#92A9BA',
    glowRgba: 'rgba(124, 152, 174, 0.24)',
    summary:
      'Early-stage RPG game concept inside the atelier notebook. No public repository, playable build, or locked gameplay specification exists yet.',
    architecture: ROBO_REBELLION.summary,
    highlights: [
      'Intentionally separated from shipped games and active software builds',
      'Zero fabricated screenshots, release windows, characters, or mechanics',
    ],
    stack: ['Concept Study', 'Pre-production'],
    note: ROBO_REBELLION.statusNote,
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    domain: 'Languages',
    note: 'Systems, application logic, and relational querying',
    items: ['TypeScript', 'JavaScript', 'Python', 'C', 'C++', 'Java', 'SQL / T-SQL'],
  },
  {
    domain: 'Web & Interactive 3D',
    note: 'Interfaces, WebGL 2 scenes, and scroll choreography',
    items: ['React 19', 'Vite', 'Next.js', 'Three.js', 'React Three Fiber', 'GSAP ScrollTrigger', 'HTML Canvas'],
  },
  {
    domain: 'Game Engineering',
    note: 'Browser simulations and native desktop runtimes',
    items: ['Godot 4', 'GDScript', 'GLSL Shaders', 'Object Pooling', 'Finite State Machines'],
  },
  {
    domain: 'Databases & Security',
    note: 'Transactional integrity, packet analysis, and lab hygiene',
    items: ['Microsoft SQL Server', 'PostgreSQL', 'Drizzle ORM', 'Supabase', 'Linux', 'Wireshark', 'Git'],
  },
];
