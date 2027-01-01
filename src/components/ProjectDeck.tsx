import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { DECK_FILTERS, DECK_ITEMS, type DeckDiscipline, type DeckItem } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

const GHOST_LINES = [
  'const grid = new CityGrid({ blocks: 96, coastal: true }); // Vice Bay',
  'tarjanSCC(dependencyGraph).filter((cycle) => cycle.length > 1);',
  'SELECT substation_id, SUM(active_kw) FROM dbo.ChargingSession GROUP BY substation_id;',
  'CREATE OR ALTER TRIGGER dbo.trg_ChargingSession_EnforceGridCapacity ON dbo.ChargingSession',
  'const roi = (riskBefore - riskAfter) / Math.max(0.5, remediationHours);',
  'const pools = prewarmObjectPools({ enemies: 160, bullets: 240, bursts: 160 });',
  'verifyJWT(token, { algorithms: ["HS256"] }); // atomic one-entry gate scan',
  'ahoCorasick.match(bytes) -> seedAndExtend(k + 1, bandedLevenshtein);',
  'VLAN 10 LABS -> ACL POLICY BOUNDARY -> VLAN 40 CORE SERVERS // Wireshark audit',
  'status: EARLY_CONCEPT; // no fabricated mechanics or unbuilt claims',
];

function wrapDelta(index: number, pos: number, length: number): number {
  if (length <= 1) return 0;
  let delta = index - pos;
  if (length >= 4) {
    while (delta > length / 2) delta -= length;
    while (delta < -length / 2) delta += length;
  }
  return delta;
}

interface ProjectDeckProps {
  onOpenDossier: (item: DeckItem) => void;
}

export function ProjectDeck({ onOpenDossier }: ProjectDeckProps) {
  const [filter, setFilter] = useState<DeckDiscipline>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startTarget: 0, moved: false });
  const wheelLockRef = useRef(0);

  const items = useMemo(
    () =>
      filter === 'all'
        ? DECK_ITEMS
        : DECK_ITEMS.filter((item) => item.disciplines.includes(filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map: Record<DeckDiscipline, number> = {
      all: DECK_ITEMS.length,
      games: 0,
      'web-3d': 0,
      systems: 0,
      security: 0,
      research: 0,
      concept: 0,
    };
    for (const item of DECK_ITEMS) {
      for (const d of item.disciplines) map[d]++;
    }
    return map;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  /* Reset deck smoothly when filter changes */
  const handleFilterChange = (next: DeckDiscipline) => {
    setFilter(next);
    setFlippedId(null);
    posRef.current = 0;
    targetRef.current = 0;
    setActiveIdx(0);
  };

  const normalizeIndex = useCallback(
    (raw: number) => {
      const len = items.length;
      if (len <= 1) return 0;
      if (len >= 4) return ((Math.round(raw) % len) + len) % len;
      return Math.max(0, Math.min(len - 1, Math.round(raw)));
    },
    [items.length],
  );

  const stepBy = useCallback(
    (dir: number) => {
      const len = items.length;
      if (len <= 1) return;
      setFlippedId(null);
      if (len >= 4) {
        targetRef.current = Math.round(targetRef.current) + dir;
      } else {
        targetRef.current = Math.max(0, Math.min(len - 1, Math.round(targetRef.current) + dir));
      }
      setActiveIdx(normalizeIndex(targetRef.current));
    },
    [items.length, normalizeIndex],
  );

  const jumpToIndex = useCallback(
    (idx: number) => {
      const len = items.length;
      if (len <= 1) return;
      setFlippedId(null);
      if (len >= 4) {
        const delta = wrapDelta(idx, targetRef.current, len);
        targetRef.current = targetRef.current + delta;
      } else {
        targetRef.current = idx;
      }
      setActiveIdx(idx);
    },
    [items.length],
  );

  /* Keyboard ArrowLeft / ArrowRight navigation when deck is in view */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
      if (!inView) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepBy]);

  /* Continuous silky 3D curved deck animation loop */
  useEffect(() => {
    let rafId = 0;
    const len = items.length;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      const diff = targetRef.current - posRef.current;
      if (reduced || Math.abs(diff) < 0.0005) {
        posRef.current = targetRef.current;
      } else {
        posRef.current += diff * 0.115;
      }

      const stageWidth = stageRef.current?.clientWidth || window.innerWidth;
      const cardSpacing = isMobile
        ? Math.min(278, stageWidth * 0.78)
        : Math.max(290, Math.min(352, stageWidth * 0.255));

      for (let i = 0; i < len; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const d = wrapDelta(i, posRef.current, len);
        const absD = Math.abs(d);
        const clamped = Math.min(3.5, absD);

        // Smooth cylindrical arc placement kept cleanly in front of z=0 drag plane so flanking cards stay clickable
        const x = d * cardSpacing - Math.sign(d) * Math.pow(clamped, 1.35) * (isMobile ? 16 : 20);
        const z = 340 - clamped * (isMobile ? 86 : 96) - clamped * clamped * 8;
        const rotY = -Math.max(-50, Math.min(50, d * 18));
        const scale = Math.max(0.68, 1 - clamped * 0.088);
        const opacity = absD > (isMobile ? 2.1 : 3.2) ? 0 : Math.max(0.22, 1 - clamped * 0.22);
        const zIndex = Math.round(60 - absD * 10);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity < 0.25 ? 'none' : 'auto';
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [items, isMobile]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    // Horizontal trackpad scroll or Shift+wheel always steers the 3D deck smoothly
    if (absX > absY * 0.85 || e.shiftKey) {
      e.preventDefault();
      const delta = absX > absY ? e.deltaX : e.deltaY;
      targetRef.current += delta * 0.0042;
      if (items.length < 4) {
        targetRef.current = Math.max(0, Math.min(items.length - 1, targetRef.current));
      }
      const next = normalizeIndex(targetRef.current);
      if (next !== activeIdx) {
        setFlippedId(null);
        setActiveIdx(next);
      }
      return;
    }

    // Subtle vertical-wheel stepping ONLY when hovering directly on the card stage center band
    if (absY > 24 && Math.abs(e.deltaX) < 10) {
      const now = performance.now();
      if (now - wheelLockRef.current < 240) return;
      const target = e.target as HTMLElement;
      if (target.closest('.deck-stage__cards')) {
        const atStart = items.length < 4 && activeIdx === 0 && e.deltaY < 0;
        const atEnd = items.length < 4 && activeIdx === items.length - 1 && e.deltaY > 0;
        if (!atStart && !atEnd) {
          wheelLockRef.current = now;
          stepBy(e.deltaY > 0 ? 1 : -1);
        }
      }
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startTarget: targetRef.current,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    const sensitivity = isMobile ? 220 : 280;
    let nextTarget = dragRef.current.startTarget - dx / sensitivity;
    if (items.length < 4) {
      nextTarget = Math.max(-0.2, Math.min(items.length - 0.8, nextTarget));
    }
    targetRef.current = nextTarget;
    const nextIdx = normalizeIndex(nextTarget);
    if (nextIdx !== activeIdx) {
      setFlippedId(null);
      setActiveIdx(nextIdx);
    }
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    // Snap cleanly to nearest card center
    targetRef.current =
      items.length < 4
        ? Math.max(0, Math.min(items.length - 1, Math.round(targetRef.current)))
        : Math.round(targetRef.current);
    setActiveIdx(normalizeIndex(targetRef.current));
  };

  const activeItem = items[activeIdx] ?? items[0];

  return (
    <section
      id="work"
      className="deck-section"
      aria-labelledby="deck-heading"
      style={{ '--deck-glow': activeItem?.glowRgba ?? 'rgba(226,152,74,0.2)' } as React.CSSProperties}
    >
      <h2 id="deck-heading" className="sr-only">
        Interactive 3D Project Archive
      </h2>

      {/* Subtle ambient code-archive background texture */}
      <div className="deck-ghost" aria-hidden="true">
        {GHOST_LINES.map((line, i) => (
          <span key={i} className="deck-ghost__line">
            {line}
          </span>
        ))}
      </div>

      {/* Atmospheric bottom aura tinted by active project */}
      <div className="deck-aura" aria-hidden="true" />

      {/* Top discipline filter bar */}
      <div className="shell deck-top">
        <div className="deck-filters" role="tablist" aria-label="Filter projects by discipline">
          {DECK_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`deck-filter ${active ? 'is-active' : ''}`}
                onClick={() => handleFilterChange(tab.id)}
              >
                <span className="deck-filter__label">{tab.label}</span>
                <span className="deck-filter__count tabular">{counts[tab.id]}</span>
              </button>
            );
          })}
        </div>

        <span className="deck-tally tabular">
          {String(items.length).padStart(2, '0')} OF {String(DECK_ITEMS.length).padStart(2, '0')}
        </span>
      </div>

      {/* Curved 3D card stage */}
      <div
        ref={stageRef}
        className="deck-stage"
        onWheel={handleWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        data-cursor="DRAG"
      >
        <div className="deck-stage__cards">
          {items.map((item, idx) => {
            const isCenter = idx === activeIdx;
            const isFlipped = flippedId === item.id;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`deck-card-slot ${isCenter ? 'is-center' : ''}`}
                style={{ '--card-accent': item.accentHex } as React.CSSProperties}
                onClick={() => {
                  if (dragRef.current.moved) return;
                  if (!isCenter) {
                    jumpToIndex(idx);
                  } else {
                    setFlippedId((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                data-cursor={isCenter ? (isFlipped ? 'FRONT' : 'FLIP') : 'FOCUS'}
              >
                <div className={`deck-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                  {/* Front face */}
                  <article className="deck-card deck-card--front">
                    <div className="deck-card__head tabular">
                      <span className="deck-card__code">{item.code}</span>
                      <span className="deck-card__year">{item.year}</span>
                    </div>

                    <div className="deck-card__media">
                      <img
                        src={assetUrl(item.image)}
                        alt={item.imageAlt}
                        className="deck-card__img"
                        draggable={false}
                      />
                      <div className="deck-card__vignette" aria-hidden="true" />
                    </div>

                    <div className="deck-card__foot">
                      <h3 className="deck-card__title">{item.title}</h3>
                      <p className="deck-card__status">{item.maturityLabel}</p>
                      <div className="deck-card__tags">
                        {item.tags.map((tag) => (
                          <span key={tag} className="deck-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>

                  {/* Back face (flipped technical preview) */}
                  <article className="deck-card deck-card--back" aria-hidden={!isFlipped}>
                    <div className="deck-card__head tabular">
                      <span className="deck-card__code">{item.code} · SPEC</span>
                      <RotateCcw size={14} strokeWidth={1.6} />
                    </div>

                    <div className="deck-card__back-body">
                      <h3 className="deck-card__title">{item.title}</h3>
                      <p className="deck-card__back-sub">{item.subtitle}</p>
                      <p className="deck-card__back-desc">{item.summary}</p>
                      <p className="deck-card__back-stack">{item.stack.join(' · ')}</p>
                    </div>

                    <div className="deck-card__back-actions">
                      <button
                        type="button"
                        className="deck-pill deck-pill--primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDossier(item);
                        }}
                      >
                        Full Dossier <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom active caption & navigation controls */}
      {activeItem && (
        <div className="shell deck-bottom">
          <div className="deck-nav-side">
            <button
              type="button"
              className="deck-arrow"
              onClick={() => stepBy(-1)}
              aria-label="Previous project"
              data-cursor="PREV"
            >
              <ChevronLeft size={18} strokeWidth={1.6} />
            </button>
            <div className="deck-dots" aria-label="Select project card">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Jump to ${item.title}`}
                  aria-current={idx === activeIdx ? 'true' : undefined}
                  className={`deck-dot ${idx === activeIdx ? 'is-active' : ''}`}
                  style={
                    idx === activeIdx ? { backgroundColor: activeItem.accentHex } : undefined
                  }
                  onClick={() => jumpToIndex(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              className="deck-arrow deck-arrow--mobile"
              onClick={() => stepBy(1)}
              aria-label="Next project"
              data-cursor="NEXT"
            >
              <ChevronRight size={18} strokeWidth={1.6} />
            </button>
          </div>

          <div className="deck-caption" key={activeItem.id}>
            <div
              className="deck-caption__meta tabular"
              style={{ color: activeItem.accentHex }}
            >
              {activeItem.maturityLabel} · {activeItem.year}
            </div>
            <p className="deck-caption__desc">{activeItem.summary}</p>
            <div className="deck-caption__actions">
              <button
                type="button"
                className="deck-pill deck-pill--primary"
                style={{ borderColor: activeItem.accentHex, color: activeItem.accentHex }}
                onClick={() => onOpenDossier(activeItem)}
                data-cursor="DOSSIER"
              >
                See the dossier <ArrowRight size={14} />
              </button>
              {activeItem.liveUrl && (
                <a
                  href={activeItem.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="deck-pill"
                  data-cursor="LIVE ↗"
                >
                  Live site <ArrowUpRight size={14} />
                </a>
              )}
              {activeItem.repoUrl && (
                <a
                  href={activeItem.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="deck-pill"
                  data-cursor="SOURCE ↗"
                >
                  Source <ArrowUpRight size={14} />
                </a>
              )}
            </div>
            <p className="deck-caption__hint tabular">
              Drag, scroll left/right or arrow keys · Click center card to flip
            </p>
          </div>

          <div className="deck-nav-side deck-nav-side--right">
            <button
              type="button"
              className="deck-arrow"
              onClick={() => stepBy(1)}
              aria-label="Next project"
              data-cursor="NEXT"
            >
              <ChevronRight size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
