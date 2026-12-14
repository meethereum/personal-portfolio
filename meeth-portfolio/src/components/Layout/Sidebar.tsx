import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { tracks } from '../../data';
import type { SectionId } from '../../types';
import { G } from '../../icons';
import { cn } from '../../utils/cn';

const NAV: { id: SectionId; glyph: string; label: string }[] = [
  { id: 'intro',        glyph: G.home,    label: 'Intro' },
  { id: 'experience',   glyph: G.work,    label: 'Experience' },
  { id: 'projects',     glyph: G.projects,label: 'Projects' },
  { id: 'skills',       glyph: G.skills,  label: 'Skills' },
  { id: 'achievements', glyph: G.awards,  label: 'Achievements' },
  { id: 'opensource',   glyph: G.git,     label: 'Open Source' },
  { id: 'publications', glyph: G.paper,   label: 'Publications' },
  { id: 'contact',      glyph: G.contact, label: 'Contact' },
  { id: 'blogs',        glyph: G.link,    label: 'Blogs' },
];

export function Sidebar() {
  const active    = useAppStore((s) => s.activeSection);
  const setActive = useAppStore((s) => s.setActiveSection);
  const isPlaying = useAppStore((s) => s.isPlaying);
  const curIdx    = useAppStore((s) => s.currentTrackIndex);

  function navigate(id: SectionId) {
    const idx = tracks.findIndex((t) => t.id === id);
    useAppStore.getState().setCurrentTrackIndex(idx);
    setActive(id);
  }

  return (
    <aside
      className="hidden md:flex flex-col flex-shrink-0 thin-scroll"
      style={{
        width: 'var(--sidebar-w)',
        background: 'var(--ink-2)',
        borderRight: '1px solid var(--border)',
      }}
      aria-label="Navigation"
    >
      {/* Wordmark */}
      <div
        className="flex-shrink-0 px-4 py-4"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        {/* Vinyl + wordmark */}
        <div className="flex items-center gap-2.5">
          <VinylMark spinning={isPlaying} />
          <div>
            <div
              style={{
                fontSize: '0.75rem', fontWeight: 800,
                letterSpacing: '-0.01em', color: 'var(--bone)',
                lineHeight: 1,
              }}
            >
              meethereum
            </div>
            <div
              style={{
                fontSize: '0.5rem', letterSpacing: '0.15em',
                color: 'var(--amber)', lineHeight: 1, marginTop: 3,
              }}
            >
              WELCOME TO THE MACHINE
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto thin-scroll py-2 px-2"
        aria-label="Section navigation"
      >
        <div style={{ marginBottom: 4 }}>
          <div className="label-xs px-2 mb-2">NAVIGATION</div>

          <div className="relative">
            {/* Animated active bar — slides between items via layout animation */}
            <AnimatePresence initial={false}>
              {NAV.map((item) =>
                item.id === active ? (
                  <motion.div
                    key="bar"
                    layoutId="nav-active-bar"
                    className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                    style={{ background: 'var(--accent)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                ) : null
              )}
            </AnimatePresence>

            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2 rounded-sm text-left',
                    'transition-colors duration-150 relative',
                    isActive ? '' : 'hover:bg-ghost'
                  )}
                  style={{
                    color: isActive ? 'var(--bone)' : 'var(--mid)',
                    background: isActive ? 'var(--ghost)' : 'transparent',
                    paddingLeft: 14,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: '0.9rem',
                      color: isActive ? 'var(--accent)' : 'var(--lo)',
                      flexShrink: 0,
                      width: 18,
                      textAlign: 'center',
                    }}
                  >
                    {item.glyph}
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: isActive ? 700 : 400 }}>
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--border)', margin: '8px 8px' }} />

        {/* Tracklist */}
        <div className="label-xs px-2 mb-2">TRACKLIST</div>
        <div>
          {tracks.map((track, i) => {
            const isNowPlaying = isPlaying && i === curIdx;
            const isCurrent    = active === track.id;
            return (
              <button
                key={track.id}
                onClick={() => navigate(track.id as SectionId)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-left transition-colors"
                style={{
                  color: isCurrent ? 'var(--accent)' : 'var(--lo)',
                }}
              >
                <span style={{ width: 20, fontSize: '0.55rem', textAlign: 'right', flexShrink: 0 }}>
                  {isNowPlaying
                    ? <WaveBars />
                    : <span style={{ color: 'var(--ghost)' }}>{track.number}</span>
                  }
                </span>
                <span style={{ fontSize: '0.68rem', flex: 1 }} className="truncate">
                  {track.title}
                </span>
                <span style={{ fontSize: '0.55rem', color: 'var(--ghost)', flexShrink: 0 }}>
                  {track.duration}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom — catalog info */}
      <div
        className="flex-shrink-0 px-4 py-3"
        style={{ borderTop: '1px solid var(--border)' }}
      >
        <div className="catalog">
          Meeth Panjwani · WCE · 2023–2027
        </div>
        <div className="catalog mt-0.5" style={{ color: 'var(--ghost)' }}>
          j/k prev/next · space play
        </div>
      </div>
    </aside>
  );
}

function VinylMark({ spinning }: { spinning: boolean }) {
  return (
    <svg
      width="28" height="28" viewBox="0 0 28 28"
      style={{
        flexShrink: 0,
        animation: spinning ? 'vinylSpin 2.4s linear infinite' : 'none',
      }}
    >
      <circle cx="14" cy="14" r="13" fill="var(--ink-3)" stroke="rgba(242,169,0,0.35)" strokeWidth="1" />
      {[0.38, 0.55, 0.72, 0.88].map((r, i) => (
        <circle key={i} cx="14" cy="14" r={13 * r}
          fill="none" stroke="rgba(233,225,208,0.06)" strokeWidth="0.8" />
      ))}
      <circle cx="14" cy="14" r="3.2" fill="var(--amber)" fillOpacity="0.9" />
    </svg>
  );
}

function WaveBars() {
  return (
    <span
      className="inline-flex items-end gap-px"
      style={{ height: 10, width: 14 }}
      aria-label="Now playing"
    >
      {[0, 0.2, 0.1, 0.3].map((d, i) => (
        <span
          key={i}
          className="wave-bar"
          style={{
            width: 2, height: '100%',
            background: 'var(--amber)',
            borderRadius: 1,
            animationDelay: `${d}s`,
          }}
        />
      ))}
    </span>
  );
}
