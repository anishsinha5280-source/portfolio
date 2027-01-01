import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#work', label: 'Archive', num: '01' },
  { href: '#profile', label: 'Profile', num: '02' },
  { href: '#connect', label: 'Connect', num: '03' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="scroll-rail" aria-hidden="true">
        <div className="scroll-rail__bar" id="scroll-progress-bar" />
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header__inner">
          <a href="#top" className="brand-mark" aria-label="Anish Sinha Digital Atelier home">
            <span className="brand-mark__box">{OWNER.monogram}</span>
            <span className="brand-mark__text">Anish Sinha</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="site-nav__link">
                {link.label}
              </a>
            ))}
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="site-nav__link site-nav__link--gh"
              data-cursor="GITHUB ↗"
            >
              GitHub <ArrowUpRight size={14} strokeWidth={1.7} />
            </a>
          </nav>

          <button
            type="button"
            className="menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-panel"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={1.6} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu-panel"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-menu__head">
            <span className="brand-mark">
              <span className="brand-mark__box">{OWNER.monogram}</span>
              <span className="brand-mark__text" style={{ display: 'inline' }}>
                {OWNER.studioTitle}
              </span>
            </span>
            <button
              type="button"
              className="drawer-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={18} strokeWidth={1.6} />
              Close
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <span className="tabular">{link.num}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-link"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href={OWNER.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-link"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
