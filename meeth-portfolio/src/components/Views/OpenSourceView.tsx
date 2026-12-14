import { motion } from 'framer-motion';
import { experience } from '../../data';
import { ViewShell, SubLabel, Tag, Panel, Divider } from './ViewShell';
import { fadeUp } from '../../motion';

/** "FEATURING" collab style */
export function OpenSourceView() {
  const oss = experience.find((e) => e.type === 'opensource');

  // Fake commit graph — 52 weeks × 7 days
  const weeks = 26;
  const days  = 7;
  const seed  = (w: number, d: number) => ((w * 7 + d) * 2654435761) >>> 0;
  function activity(w: number, d: number): 0 | 1 | 2 | 3 {
    const v = seed(w, d) % 100;
    if (v > 85) return 3;
    if (v > 65) return 2;
    if (v > 40) return 1;
    return 0;
  }

  const levelColor = ['var(--ghost)', 'rgba(242,169,0,0.25)', 'rgba(242,169,0,0.55)', 'var(--accent)'];

  return (
    <ViewShell catalogNumber="MR-006" title="Open Source">

      {/* ── FEATURING header ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{ marginBottom: 28 }}
      >
        <div className="label-xs" style={{ marginBottom: 8 }}>FEATURING</div>
        <div
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.8rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            color: 'var(--hi)',
          }}
        >
          Meeth
          <span style={{ color: 'var(--lo)', fontWeight: 400 }}> feat. </span>
          <span style={{ color: 'var(--accent)' }}>CNCF Harbor</span>
        </div>
        <div style={{ fontSize: '0.65rem', color: 'var(--lo)', marginTop: 6 }}>
          {oss?.period ?? 'Sep 2025 – present'}
        </div>
      </motion.div>

      {/* ── Commit graph ──────────────────────────────────────── */}
      <SubLabel>CONTRIBUTION GRAPH</SubLabel>
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          gap: 2,
          marginBottom: 24,
          overflowX: 'auto',
          paddingBottom: 4,
        }}
        aria-label="Contribution activity graph"
      >
        {/* Day rows */}
        {Array.from({ length: days }).map((_, d) => (
          <motion.div
            key={d}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: d * 0.04, duration: 0.25 }}
            style={{ display: 'flex', gap: 2 }}
          >
            {Array.from({ length: weeks }).map((_, w) => {
              const level = activity(w, d);
              return (
                <div
                  key={w}
                  style={{
                    width: 10, height: 10,
                    borderRadius: 1,
                    background: levelColor[level],
                    transition: 'background 0.1s',
                  }}
                  title={`Week ${w + 1}, day ${d + 1}: ${level} commits`}
                />
              );
            })}
          </motion.div>
        ))}
      </div>

      <Divider />

      {/* ── Entry detail ──────────────────────────────────────── */}
      {oss && (
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Panel>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              {/* GitHub wordmark glyph */}
              <div style={{
                width: 36, height: 36, flexShrink: 0,
                background: 'var(--ink-4)',
                border: '1px solid var(--border)',
                borderRadius: 2,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', color: 'var(--mid)',
              }}>
                {/* Nerd font GitHub glyph */}
                &#xE0A0;
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--hi)' }}>{oss.org}</div>
                <div style={{ fontSize: '0.62rem', color: 'var(--lo)', marginTop: 2 }}>{oss.period}</div>
              </div>
            </div>

            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {oss.bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.72rem', color: 'var(--mid)', lineHeight: 1.65 }}>
                  <span style={{ color: 'var(--lo)', flexShrink: 0 }}>–</span>
                  {b}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 14 }}>
              {oss.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>

            <a
              href="https://github.com/goharbor/harbor"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-block', marginTop: 14,
                fontSize: '0.62rem', color: 'var(--accent)',
                textDecoration: 'none', letterSpacing: '0.06em',
              }}
            >
              ↗ github.com/goharbor/harbor
            </a>
          </Panel>
        </motion.div>
      )}
    </ViewShell>
  );
}
