import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { NIGHTSHIFT, OWNER } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

export function Hero() {
  return (
    <section id="top" className="hero" data-ground-stop="#0B0C0E">
      <div className="hero__media-wrap" aria-hidden="true">
        <img
          src={assetUrl('images/plate-hero.jpg')}
          alt=""
          className="hero__img"
          data-hero-parallax
          fetchPriority="high"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__aperture-line" aria-hidden="true" data-hero-frame />

      <div className="shell hero__content">
        <div data-hero-copy>
          <h1 className="hero__title">
            Anish Sinha
            <span className="hero__title-accent">{OWNER.studioTitle}</span>
          </h1>
        </div>

        <div className="hero__side" data-hero-side>
          <p className="hero__lead">
            Developer, game creator, and cybersecurity researcher at VIT — crafting browser 3D
            worlds, static analysis tools, relational engines, and controlled security studies.
          </p>
          <div className="hero__actions">
            <a href="#nightshift" className="btn-primary">
              Enter the work <ArrowDown size={16} strokeWidth={1.8} />
            </a>
            <a
              href={NIGHTSHIFT.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
            >
              Play NightShift <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          </div>
        </div>
      </div>

      <div className="shell hero__bottom-strip tabular" data-hero-meta>
        <span>{OWNER.roleLine}</span>
        <span>SHIPPED BUILDS · RESEARCH · CONCEPTS — 2026</span>
      </div>
    </section>
  );
}
