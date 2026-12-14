import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { person } from '../../data';
import { ViewShell, SubLabel, PaperPanel, Divider } from './ViewShell';
import { useAudio } from '../../hooks/useAudio';

const LINKS = [
  {
    id: 'email',
    label: 'Email',
    value: person.email,
    href: `mailto:${person.email}`,
    glyph: '\uF0E0', // fa-envelope
  },
  {
    id: 'github',
    label: 'GitHub',
    value: person.github,
    href: `https://${person.github}`,
    glyph: '\uE0A0', // git glyph (NF)
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: person.linkedin,
    href: `https://${person.linkedin}`,
    glyph: '\uF0E1', // fa-linkedin
  },
  {
    id: 'x',
    label: 'X',
    value: 'x.com/MeethP78265',
    href: 'https://x.com/MeethP78265',
    glyph: '𝕏',
  },
  {
    id: 'medium',
    label: 'Medium',
    value: 'medium.com/@meethpanjwani22',
    href: 'https://medium.com/@meethpanjwani22',
    glyph: 'M',
  },
];

/** Booking rider sheet style */
export function ContactView() {
  const { play } = useAudio();
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard.writeText(person.email).catch(() => {});
    play('click');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <ViewShell catalogNumber="MR-008" title="Contact">

      {/* ── Rider sheet header ─────────────────────────────────── */}
      <PaperPanel style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.55rem', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.4, marginBottom: 4 }}>
              Artist Rider / Booking Sheet
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
              {person.name}
            </div>
            <div style={{ fontSize: '0.65rem', opacity: 0.5, marginTop: 2 }}>
              {person.college} · {person.years}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.55rem', opacity: 0.4, letterSpacing: '0.1em' }}>LABEL</div>
            <div style={{ fontSize: '0.68rem', fontWeight: 700 }}>Meethereum Records</div>
            <div style={{ fontSize: '0.55rem', opacity: 0.4, marginTop: 2 }}>MR-008 · 2026</div>
          </div>
        </div>
        <div style={{
          marginTop: 16, paddingTop: 12,
          borderTop: '1px solid rgba(14,12,10,0.15)',
          fontSize: '0.68rem', lineHeight: 1.75, opacity: 0.7,
        }}>
          Available for ML/AI engineering roles. I work on distributed systems,
          GPU infrastructure, and AI/ML tooling. Final year ends in 2027.
        </div>
      </PaperPanel>

      {/* ── Contact rows ──────────────────────────────────────── */}
      <SubLabel>BOOKING CONTACTS</SubLabel>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 24 }}>
        {LINKS.map((link, idx) => (
          <motion.a
            key={link.id}
            href={link.href}
            target={link.id !== 'email' ? '_blank' : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.07, duration: 0.3 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 14px',
              background: 'var(--ink-3)',
              border: '1px solid var(--border)',
              borderLeft: '3px solid var(--border)',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'border-color 0.15s, background 0.15s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderLeftColor = 'var(--accent)';
              el.style.background = 'var(--ink-4)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderLeftColor = 'var(--border)';
              el.style.background = 'var(--ink-3)';
            }}
          >
            <span
              aria-hidden="true"
              style={{ fontSize: '1.1rem', color: 'var(--lo)', width: 22, flexShrink: 0, textAlign: 'center' }}
            >
              {link.glyph}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.55rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--lo)', marginBottom: 2 }}>
                {link.label}
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--hi)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {link.value}
              </div>
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--lo)' }}>↗</span>
          </motion.a>
        ))}
      </div>

      {/* ── Copy email button ──────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button
          onClick={copyEmail}
          aria-label="Copy email address to clipboard"
          style={{
            background: copied ? 'var(--ink-4)' : 'var(--ink-3)',
            border: `1px solid ${copied ? 'var(--accent)' : 'var(--border)'}`,
            color: copied ? 'var(--accent)' : 'var(--mid)',
            padding: '8px 16px',
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            cursor: 'pointer',
            fontFamily: 'inherit',
            borderRadius: 2,
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span key="check"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                ✓ COPIED
              </motion.span>
            ) : (
              <motion.span key="copy"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                COPY EMAIL
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <Divider />

      {/* ── Rider fine print ──────────────────────────────────── */}
      <div style={{ fontSize: '0.6rem', color: 'var(--ghost)', lineHeight: 1.9 }}>
        <div>Preferred contact: email or GitHub issues.</div>
        <div>Response time: usually within 24h.</div>
        <div>Open to: full-time, internships, collaborations.</div>
      </div>
    </ViewShell>
  );
}
