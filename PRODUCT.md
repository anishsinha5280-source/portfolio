# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript static frontend, deployed to GitHub Pages via GitHub Actions with relative Vite asset configuration (`base: './'`), no backend dependencies, no SSR, no server-only APIs, and refresh-safe client navigation. (Explicitly required in the project brief.)

## Users

Recruiters, engineering leads, game-development collaborators, research mentors, and fellow builders evaluating Anish Sinha's range across software engineering, 3D/interactive game development, database systems, and cybersecurity research.

## Product Purpose

Anish Sinha's personal portfolio — framed as a "Digital Atelier" — presenting verified shipped projects, engineering experiments, and ongoing research concepts through an editorial, scroll-choreographed showcase hosted permanently on GitHub Pages. Success means a visitor immediately grasps the breadth of Anish's craft (developer, game creator, researcher, builder), distinguishes shipped work from experiments and concepts, and can inspect or jump directly to verified live demos and GitHub repositories.

## Positioning

Unlike conventional developer portfolios or terminal-themed cybersecurity pages, this site presents technical work — a WebGL 2 open-world driving game (NightShift), a browser-based 3D AST static analyzer (DeadCode), a budget-aware vulnerability optimizer (Cyber-ROI), and a T-SQL electrical grid arbitration engine (GridSync) — with the pacing, typography, and cinematic restraint of an independent creative studio.

## Operating Context

Visitors browse on desktop (full cinematic GSAP ScrollTrigger choreography, parallax, pinned storytelling, horizontal project gallery) and mobile (recomposed vertical layouts, touch-friendly controls, reduced 3D complexity, honoring `prefers-reduced-motion`). Hosted at `https://anishsinha5280-source.github.io/portfolio/` (GitHub Pages subpath).

## Capabilities and Constraints

- Must work strictly on GitHub Pages as a static Vite + React + TypeScript bundle (`vite.config.ts` relative `base: './'`, GitHub Actions `.github/workflows/deploy.yml`, `.nojekyll`, refresh-safe hash/section navigation).
- Must use GSAP ScrollTrigger deliberately for hero entrance, multi-layer parallax, pinned storytelling, image masking/reveals, horizontal project gallery, typography transforms, background transitions, and scroll-progress indicator — honoring `prefers-reduced-motion`.
- NightShift must receive a full-width, cinematic centerpiece presentation.
- Must strictly separate **Completed / Shipped Projects** from **Research & Active Experiments** and **Game Concepts** — never fabricating repository URLs, gameplay features, achievements, benchmarks, or completed functionality.
- Open decisions (pending user confirmation): contact email/resume link, personal portrait availability, and whether to showcase additional public GitHub repos discovered during inspection (`Neon Rift`, `CampusPass`, `moc2` Hybrid Malware Signature Detection, `Automated Pentesting IDP`).

## Brand Commitments

- Owner: **Anish Sinha** (`anishsinha5280-source`) — Computer Science & Engineering student at VIT, specializing in Cybersecurity; Junior Core Member of the Whitehats Club; vibe coder.
- Concept name pinned by brief: **Digital Atelier** (independent creative studio tone, avoiding generic developer templates and cliché cybersecurity aesthetics).
- Verified motto from existing profile: "Build. Test. Understand. Improve."
- Verified links: `https://github.com/anishsinha5280-source`, `https://www.linkedin.com/in/anish-sinha-cybersec/`.

## Evidence on Hand

Verified directly from public GitHub repositories (`anishsinha5280-source`) and the brief on 2026-12-31:

### Shipped / Built Software & Games
1. **NightShift** (`https://github.com/anishsinha5280-source/NightShift`, live: `https://anishsinha5280-source.github.io/NightShift/`): React 19, Vite, TypeScript, Tailwind CSS 4, Three.js (`^0.188.0`) WebGL 2 browser driving game set in Vice Bay. Free Roam plus 5 checkpoint runs (`First Gear`, `Coastal Cut`, `Cross Town`, `Redline`, `The Night Shift`). Features Volterra GT clearcoat metal-flake paint shader, Morning/Dusk/Night lighting, dynamic car reflections, parallax road detail, foliage translucency, cascaded shadows, smoke, heat haze, sun rays, orbit/chase cameras, minimap, keyboard & touch controls, and overhead fallback when WebGL 2 is unavailable. Verified visual assets fetched locally from repo: `public/images/nightshift-vice-bay.jpg` and `public/images/nightshift-vice-bay-mobile.jpg` (credits in NightShift's `public/asset-credits.txt`).
2. **DeadCode** (`https://github.com/anishsinha5280-source/DeadCode_Github_Visualiser`, live: `https://anishsinha5280-source.github.io/DeadCode_Github_Visualiser/`): React 19, TypeScript, Vite 6, Three.js / React Three Fiber / Drei, Acorn, GSAP, Lenis. Client-side static code analyzer and 3D architecture visualizer that parses `.ts/.tsx/.js/.jsx/.py/.css/.scss/.vue/.svelte` locally in the browser (no server upload), detects dead files, unused exports, Tarjan SCC circular dependencies, LOC/complexity hotspots, health score (0–100), includes `nexus-runtime` & `ledger-core` samples, 3D Orbit mode, and 2D SVG blueprint fallback.
3. **Cyber-ROI** (`https://github.com/anishsinha5280-source/Cyber-ROI-Vulnerability-Risk-Prioritization`, live: `https://trial2-0-ydb9.vercel.app/`): React 19, TypeScript, Vite, Tailwind CSS 4, Supabase Auth. Budget-aware vulnerability risk prioritization combining CVSS, EPSS, CISA KEV status, asset criticality, internet-facing exposure, and remediation hours. Compares severity-first, composite-risk, and ROI-optimized triage with explainable selection/deferral across Overview, Findings, Optimize, Plan, Insights, and Import views.
4. **GridSync — Intelligent EV Charging & Depot Management Engine** (`https://github.com/anishsinha5280-source/Grid_Sync_EV_Charging_Station_Manager`, live: `https://dbms-project-trial.vercel.app`): Microsoft SQL Server (T-SQL) relational engine (`sql/01_create_database.sql`–`09_test_queries.sql`: 13 core entities from `Substation` and `ChargingStation` down to `ChargerBay`, `FleetMission`, `Reservation`, `ChargingSession`, `Invoice`, `Payment`; 4 triggers including grid capacity enforcement & overlap prevention; 9 stored procedures including `sp_StartChargingSession` and `sp_GetChargingPriority`). Also includes a PostgreSQL/Supabase migration and Node/Express/Vercel web upgrade.
5. **Additional public repos discovered (inclusion TBD)**:
   - **Neon Rift: Wave Survival** (`https://github.com/anishsinha5280-source/neon_rift_survival_game`, live: `https://neon-rift-survival-game.vercel.app`): Godot 4 + React/TypeScript/Canvas dual-target top-down wave survival game (3 enemy archetypes, 7 object pools, runtime PCM audio synthesis).
   - **CampusPass** (`https://github.com/anishsinha5280-source/qr-ticketing-system`, live: `https://qr-ticketing-system-one.vercel.app`): Next.js 16 + PostgreSQL + Drizzle ORM QR event ticketing with HS256 JWT tickets and atomic check-in.
   - **moc2 — Hybrid Malware Signature Detection** (`https://github.com/anishsinha5280-source/moc2`, live: `https://moc2-two.vercel.app`): Academic project (Member 2) combining Aho-Corasick exact DFA with Pigeonhole seed-and-extend fuzzy matching.
   - **Automated Pentesting IDP** (fork, `https://github.com/anishsinha5280-source/Innovative-Design-Project---Automated-Pentesting-`): Python evaluation framework for LLM-driven pentesting agents in controlled lab environments.

### Research & Active Experiments (not shipped products)
6. **Adaptive University Research Network** (sourced from owner's existing portfolio `anishsinha5280-source`): Network-security project concept connecting university labs, faculty, students, and servers via VLANs, IP addressing, routing, ACLs, firewalls, and Wireshark verification, with context-aware access control. No standalone public repository linked.
7. **AI-Assisted OSINT, Privacy & Law** (sourced from owner's existing portfolio): Research in progress examining how AI-assisted collection and correlation of public online information impacts privacy, persistent monitoring, profiling, and legal/ethical frameworks. No standalone public repository linked.

### Concepts (early-stage, unbuilt)
8. **Robo Rebellion** (from project brief): RPG game concept. No public repository or verified gameplay specification exists yet — must be clearly labeled as a Concept without inventing mechanics, characters, or release dates.

### Absences (do not fabricate)
- No personal headshot or studio portrait provided yet.
- No verified direct contact email address or phone number provided yet.
- No verified awards, client testimonials, user counts, or benchmark claims.
- No standalone GitHub repository for Adaptive University Research Network, OSINT Research, or Robo Rebellion.

## Product Principles

1. **Fact before flourish**: Every claim, status badge, stack tag, and URL traces back to verified repositories or the owner's confirmed copy.
2. **Clear maturity taxonomy**: Shipped builds, active research, and early concepts never blur together visually or verbally.
3. **Atmosphere serves the artifact**: Motion and editorial staging heighten each project's real engineering story without obscuring specs or links.
4. **Static resilience**: Every asset, animation, and navigation target degrades cleanly on mobile, low-GPU hardware, `prefers-reduced-motion`, and GitHub Pages subpaths.
