# Design System — Anish Sinha Digital Atelier

## Visual World

**Nocturnal Darkroom & Optical Contact Sheet** (`seed:eb918719a8c2a15e`, Candidate 4 of 7 grounded directions).

An independent creative studio monograph framed around obsidian film-base grounds, calibrated tungsten-amber accents, razor-cut photographic plates, and subtle optical registration hairlines. Avoids generic developer-portfolio templates, neon cybersecurity tropes, terminal green-on-black styling, gradient text, and glassmorphic card clutter.

## Palette & Atmospheric Temperature Stops

Defined in `src/styles/tokens.css` and modulated dynamically via GSAP `ScrollTrigger` against `[data-ground-stop]` sections:

| Token | Value | Role |
| --- | --- | --- |
| `--ground-obsidian` | `#0B0C0E` | Hero, manifesto, profile, colophon |
| `--ground-dusk` | `#19100C` | NightShift Vice Bay cinema stage |
| `--ground-archive` | `#0D0E11` | Selected Builds horizontal contact sheet |
| `--ground-mineral` | `#0C1217` | Research & Active Experiments band |
| `--surface-plate` | `#131518` | Photographic plate backing |
| `--surface-drawer` | `#101215` | Slide-over editorial dossier drawer |
| `--ink-bone` | `#EFEBE3` | Primary ink (~16.8:1 on obsidian) |
| `--ink-silver` | `#B3B8C0` | Secondary editorial prose |
| `--ink-pewter` | `#8C939E` | Quiet metadata and tabular labels |
| `--accent-amber` | `#E2984A` | Halogen-amber focal accent, active states, optical rail |
| `--accent-mineral` | `#6B9AB4` | Muted cool steel-blue strictly for Research semantics |
| `--rule-hairline` | `rgba(239, 235, 227, 0.13)` | Structural dividing rules |
| `--rule-strong` | `rgba(239, 235, 227, 0.28)` | Frame ticks and secondary buttons |

## Typography (Self-Hosted via `@fontsource`)

| Role | Face | Usage |
| --- | --- | --- |
| Display & Body | `Schibsted Grotesk` (400–700) | Headlines (`-0.035em` to `-0.04em`), navigation, body copy |
| Editorial Accent | `Instrument Serif` (400 italic) | Cinema accent words (*Digital Atelier*, *Vice Bay*, *Builds*, *Inquiry*, *Rebellion*) |
| Technical / Tabular | `JetBrains Mono` (400–500) | Catalog codes, plate indices, route times, stack metadata, diagram labels |

All numeric indices, route times, and plate counters apply `font-variant-numeric: tabular-nums`.

## Components & Layout Grammar

- **Header (`Header.tsx`)**: Fixed `4.5rem` translucent-on-scroll bar with `AS` optical box monogram, 5 direct anchor links (`NightShift`, `Work`, `Research`, `Profile`, `Connect`), skip-to-content link, and full-screen mobile overlay drawer.
- **Maturity Stamps**: Quiet rectangular registration labels separating `Shipped` (amber border), `Academic Build` (silver border), `Research` (mineral-blue border), and `Early Concept` (dashed border).
- **Buttons**: Sharp-cornered `btn-primary` (bone fill → amber on hover) and `btn-quiet` (hairline border → amber highlight).
- **Interactive Modules**:
  - NightShift `Morning` / `Dusk` / `Night` mood grading switch mirroring the game's session bar.
  - Slide-over `ProjectDrawer` with accessible focus handling, `Escape` dismissal, and bespoke inline SVG `ProjectSchematic` flow diagrams.
  - Interactive `NetworkTopologyDiagram` (VLAN 10/20/30/40 + Gateway ACL + Wireshark verification).

## Motion & Choreography (`src/App.tsx`)

Implemented with `gsap` + `ScrollTrigger` inside `gsap.matchMedia()`:

1. Top `2px` halogen-amber scroll-progress rail scaled via `scaleX`.
2. Hero entrance timeline (`power4.out`) and subtle scroll-linked parallax drift on hero imagery and display masthead.
3. Smooth chapter background-color temperature interpolation (`--stage-bg`).
4. Desktop-only (`min-width: 1024px`) pinned **NightShift** widescreen aperture reveal cycling three verified story beats (`Open City`, `Five Runs`, `Rendering Pipeline`).
5. Desktop-only pinned horizontal **Selected Builds** contact-sheet filmstrip translating 6 project plates with live `PLATE 01 / 06` counter and subtle inner-image parallax drift.
6. Aperture clip-path reveal on the **Robo Rebellion** concept frame.
7. Full `prefers-reduced-motion: reduce` fallback removing pins, transforms, and transitions while keeping every section visible.

## Browser Surface Craft

- Selection highlight: halogen-amber background with obsidian ink.
- Caret: `--accent-amber`.
- Scrollbar: slim `7px` obsidian track with translucent bone thumb hovering to amber.
- Focus rings: `2px solid var(--accent-amber)` with `3px` offset.
