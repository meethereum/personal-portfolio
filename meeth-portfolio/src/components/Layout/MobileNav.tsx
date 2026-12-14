import { useAppStore } from '../../store/appStore';
import { G } from '../../icons';
import { tracks } from '../../data';
import type { SectionId } from '../../types';

const ITEMS: { id: SectionId; glyph: string; label: string }[] = [
  { id: 'intro',        glyph: G.home,    label: 'Home'    },
  { id: 'experience',   glyph: G.work,    label: 'Work'    },
  { id: 'projects',     glyph: G.projects,label: 'Projects'},
  { id: 'skills',       glyph: G.skills,  label: 'Skills'  },
  { id: 'contact',      glyph: G.contact, label: 'Contact' },
  { id: 'blogs',        glyph: G.link,    label: 'Blogs'   },
];

export function MobileNav() {
  const active = useAppStore((s) => s.activeSection);
  const set    = useAppStore((s) => s.setActiveSection);
  const setTrack = useAppStore((s) => s.setCurrentTrackIndex);

  function navigate(id: SectionId) {
    const trackIndex = tracks.findIndex((track) => track.id === id);
    if (trackIndex !== -1) setTrack(trackIndex);
    set(id);
  }

  return (
    <nav
      className="md:hidden flex items-center justify-around flex-shrink-0"
      style={{
        height: 52,
        background: 'var(--ink)',
        borderTop: '1px solid var(--border)',
      }}
      aria-label="Mobile navigation"
    >
      {ITEMS.map(({ id, glyph, label }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => navigate(id)}
            aria-current={isActive ? 'page' : undefined}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              background: 'none', border: 'none', cursor: 'pointer',
              color: isActive ? 'var(--accent)' : 'var(--lo)',
              padding: '6px 8px',
              transition: 'color 0.15s',
            }}
          >
            <span aria-hidden="true" style={{ fontSize: '1.1rem' }}>{glyph}</span>
            <span style={{ fontSize: '0.5rem', letterSpacing: '0.08em' }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
