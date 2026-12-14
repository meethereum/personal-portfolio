import { motion } from 'framer-motion';
import { publications } from '../../data';
import { ViewShell, SubLabel, PaperPanel } from './ViewShell';

/** 7-inch single sleeve style */
export function PublicationsView() {
  return (
    <ViewShell catalogNumber="MR-007" title="Publications">
      <SubLabel>SINGLES</SubLabel>

      {publications.map((pub, idx) => (
        <motion.div
          key={pub.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.08, duration: 0.35, ease: [0.2, 0.9, 0.1, 1] }}
          style={{ marginBottom: 24 }}
        >
          {/* Sleeve */}
          <div style={{
            display: 'flex',
            gap: 20,
            flexWrap: 'wrap',
          }}>
            {/* 7-inch sleeve art */}
            <div style={{ flexShrink: 0 }}>
              <SevenInchSleeve title={pub.title} year={pub.year} />
            </div>

            {/* Details */}
            <div style={{ flex: 1, minWidth: 200 }}>
              <div className="catalog" style={{ marginBottom: 8 }}>{pub.venue} · {pub.year}</div>
              <h3 style={{
                fontSize: '0.9rem', fontWeight: 800,
                color: 'var(--hi)', lineHeight: 1.3,
                marginBottom: 12,
              }}>
                {pub.title}
              </h3>
              <p style={{
                fontSize: '0.72rem', color: 'var(--mid)',
                lineHeight: 1.75, marginBottom: 16,
              }}>
                {pub.description}
              </p>

              {pub.link && (
                <a
                  href={pub.link}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    fontSize: '0.62rem', letterSpacing: '0.08em',
                    color: 'var(--ink)',
                    background: 'var(--accent)',
                    padding: '5px 14px',
                    borderRadius: 2,
                    textDecoration: 'none',
                    fontWeight: 700,
                    transition: 'opacity 0.15s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.8'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
                >
                  READ ↗
                </a>
              )}
            </div>
          </div>

          {/* Liner notes — cream paper */}
          <PaperPanel style={{ marginTop: 16 }}>
            <div style={{ fontSize: '0.62rem', fontStyle: 'italic', lineHeight: 1.8 }}>
              <div style={{ fontWeight: 700, marginBottom: 4, fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Liner Notes
              </div>
              Presented at {pub.venue}. The paper covers the MetaLens system architecture:
              how the Iceberg and Parquet parsers handle schema evolution, the Git-style
              diff algorithm, and latency at 1M+ row scale.
            </div>
          </PaperPanel>
        </motion.div>
      ))}
    </ViewShell>
  );
}

function SevenInchSleeve({ title, year }: { title: string; year: string }) {
  return (
    <svg width="130" height="130" viewBox="0 0 130 130" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sleeve-bg" cx="30%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#2a1800" />
          <stop offset="100%" stopColor="#0e0c0a" />
        </radialGradient>
      </defs>
      {/* Sleeve */}
      <rect width="130" height="130" fill="url(#sleeve-bg)"
        stroke="rgba(233,225,208,0.1)" strokeWidth="1" />

      {/* Record peeking from sleeve */}
      <circle cx="80" cy="80" r="42" fill="#161310"
        stroke="rgba(233,225,208,0.08)" strokeWidth="1" />
      {[0.35,0.55,0.75,0.9].map((r, i) => (
        <circle key={i} cx="80" cy="80" r={42 * r}
          fill="none" stroke="rgba(233,225,208,0.05)" strokeWidth="0.8" />
      ))}
      <circle cx="80" cy="80" r="6" fill="var(--ink-3, #1e1a16)"
        stroke="rgba(242,169,0,0.4)" strokeWidth="1" />
      <circle cx="80" cy="80" r="2" fill="#f2a900" />

      {/* Label strip */}
      <rect x="0" y="0" width="58" height="130" fill="rgba(0,0,0,0.3)" />
      {/* Rotated title */}
      <text
        x="29" y="10"
        fill="#f2a900" fontSize="5" fontFamily="monospace"
        textAnchor="middle"
        transform="rotate(90 29 65)"
        letterSpacing="0.5"
      >
        {title.length > 30 ? title.slice(0, 30) + '…' : title}
      </text>
      <text x="8" y="118" fill="rgba(233,225,208,0.3)" fontSize="4.5" fontFamily="monospace">
        {year}
      </text>
      <text x="8" y="125" fill="rgba(242,169,0,0.5)" fontSize="4" fontFamily="monospace">
        MR-007
      </text>
    </svg>
  );
}
