import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { NIGHTSHIFT, OWNER } from '../data/portfolio';
import { assetUrl } from '../utils/asset';
import { HeroCanvas } from './HeroCanvas';
import { Magnetic } from './Magnetic';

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
        <HeroCanvas />
        <div className="hero__scrim" />
      </div>

      <div className="hero__aperture-line" aria-hidden="true" data-hero-frame>
        <span className="hero__cross hero__cross--tl" />
        <span className="hero__cross hero__cross--tr" />
        <span className="hero__cross hero__cross--bl" />
        <span className="hero__cross hero__cross--br" />
      </div>

      <div className="shell hero__content">
        <div data-hero-copy>
          <h1 className="hero__title">
            <span className="mask-line">
              <span className="mask-line__inner" data-hero-line>
                Anish Sinha
              </span>
            </span>
            <span className="mask-line">
              <span className="hero__title-accent mask-line__inner" data-hero-line>
                {OWNER.studioTitle}
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__side" data-hero-side>
          <p className="hero__lead">
            Developer, game creator, and cybersecurity researcher at VIT — crafting browser 3D
            worlds, static analysis tools, relational engines, and controlled security studies.
          </p>
          <div className="hero__actions">
            <Magnetic>
              <a href="#nightshift" className="btn-primary" data-cursor="ENTER">
                Enter the work <ArrowDown size={16} strokeWidth={1.8} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={NIGHTSHIFT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-quiet"
                data-cursor="PLAY ↗"
              >
                Play NightShift <ArrowUpRight size={16} strokeWidth={1.7} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="shell hero__bottom-strip tabular" data-hero-meta>
        <span>{OWNER.roleLine}</span>
        <span className="hero__scroll-cue">
          <span className="hero__scroll-pulse" aria-hidden="true" />
          SCROLL TO EXPLORE — 2026
        </span>
      </div>
    </section>
  );
}
