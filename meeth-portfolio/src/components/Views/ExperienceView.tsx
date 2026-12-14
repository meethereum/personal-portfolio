import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experience } from '../../data';
import { ViewShell, SubLabel, Tag } from './ViewShell';
import { fadeUp } from '../../motion';

/** Tour-dates gig-poster style */
export function ExperienceView() {
  const [open, setOpen] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <ViewShell catalogNumber="MR-002" title="Experience">

      <SubLabel>TOUR DATES</SubLabel>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {experience.map((entry, idx) => {
          const isOpen = open === entry.id;
          const isOSS  = entry.type === 'opensource';

          return (
            <motion.div
              key={entry.id}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                border: '1px solid var(--border)',
                borderLeft: `3px solid ${isOpen ? 'var(--accent)' : 'var(--border)'}`,
                background: isOpen ? 'var(--ink-3)' : 'var(--ink-2)',
                transition: 'border-color 0.2s, background 0.2s',
              }}
            >
              {/* Header row — always visible */}
              <button
                onClick={() => setOpen(isOpen ? null : entry.id)}
                aria-expanded={isOpen}
                style={{
                  width: '100%', background: 'none', border: 'none',
                  cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                  padding: '14px 16px',
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr auto',
                  gap: 16,
                  alignItems: 'center',
                }}
              >
                {/* Big date block — split-flap aesthetic */}
                <div
                  style={{
                    background: isOpen ? 'var(--accent)' : 'var(--ink-4)',
                    color: isOpen ? 'var(--ink)' : 'var(--lo)',
                    padding: '8px 6px',
                    textAlign: 'center',
                    borderRadius: 1,
                    transition: 'background 0.2s, color 0.2s',
                  }}
                >
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1 }}>
                    {entry.period.split(' – ')[0]}
                  </div>
                  <div style={{ fontSize: '0.5rem', letterSpacing: '0.08em', marginTop: 4, opacity: 0.7 }}>
                    {entry.period.split(' – ')[1] ?? ''}
                  </div>
                </div>

                {/* Title + venue */}
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--hi)' }}>
                    {entry.role}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--lo)', marginTop: 3 }}>
                    {entry.org} · {entry.city}
                  </div>
                </div>

                {/* Stamp */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <div
                    style={{
                      fontSize: '0.52rem', fontWeight: 800,
                      letterSpacing: '0.12em',
                      border: `1px solid ${isOSS ? '#4ade80' : 'var(--accent)'}`,
                      color: isOSS ? '#4ade80' : 'var(--accent)',
                      padding: '2px 6px',
                      borderRadius: 1,
                      transform: 'rotate(-2deg)',
                    }}
                  >
                    {isOSS ? 'OPEN SOURCE' : 'ON TOUR'}
                  </div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--lo)' }}>
                    {isOpen ? '▲' : '▼'}
                  </div>
                </div>
              </button>

              {/* Expanded detail */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="detail"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 16px 16px 16px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                      {/* Venue description */}
                      {entry.venue && (
                        <div style={{ fontSize: '0.62rem', color: 'var(--lo)', marginBottom: 12, fontStyle: 'italic' }}>
                          Stage: {entry.venue}
                        </div>
                      )}

                      {/* Bullets */}
                      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {entry.bullets.map((b, i) => (
                          <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.72rem', color: 'var(--mid)', lineHeight: 1.65 }}>
                            <span style={{ color: 'var(--lo)', flexShrink: 0, marginTop: 1 }}>–</span>
                            {b}
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12 }}>
                        {entry.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </ViewShell>
  );
}
