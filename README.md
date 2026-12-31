# Anish Sinha — Digital Atelier

Personal portfolio built as a static React + Vite + TypeScript experience with GSAP ScrollTrigger choreography, self-hosted typography (`Schibsted Grotesk`, `Instrument Serif`, `JetBrains Mono`), and verified project records from GitHub (`anishsinha5280-source`).

## Structure & Maturity Separation

- **NightShift** — Featured full-width widescreen presentation (Three.js WebGL 2 driving game in Vice Bay).
- **Selected Builds** — Horizontal contact-sheet archive reel (desktop) / vertical editorial stream (mobile): `DeadCode`, `Cyber-ROI`, `GridSync`, `Neon Rift`, `CampusPass`, and `Hybrid Signature Engine (moc2)`.
- **Research & Experiments** — `Adaptive University Research Network` (with interactive VLAN topology diagram), `AI-Assisted OSINT, Privacy & Law`, and `Automated Pentesting Evaluation Framework` (forked repository).
- **Game Concept Notebook** — `Robo Rebellion` (explicitly marked as an early-stage, unbuilt RPG concept).

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages Deployment

Configured for subpath hosting via:
- `vite.config.ts` using `base: './'`
- `src/utils/asset.ts` resolving `public/` files through `import.meta.env.BASE_URL`
- `public/.nojekyll`
- `.github/workflows/deploy.yml` building `./dist` and publishing through `actions/deploy-pages@v4`

In GitHub → **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. Pushing to `main` (or running the workflow manually from the **Actions** tab) builds and publishes the site.

## Visual Asset Credits

- **NightShift Vice Bay imagery** (`public/images/nightshift-vice-bay*.jpg`): fetched directly from `anishsinha5280-source/NightShift`; vehicle base mesh & Poly Haven PBR/scenery attributions are preserved in NightShift's `public/asset-credits.txt`.
- **Editorial studio plates** (`public/images/plate-*.jpg`): custom-generated visual plates representing the atelier hero and each project dossier without fabricating screenshots or unbuilt features.
