import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data';
import { ViewShell, SubLabel, Tag, Divider } from './ViewShell';
import { AlbumCover } from '../Brand/AlbumCover';
import { fadeUp } from '../../motion';
import type { Project } from '../../types';

export function ProjectsView() {
  const [selected, setSelected] = useState<Project | null>(null);
  const main   = projects.filter((p) => !p.isGraceNote);
  const graces = projects.filter((p) => p.isGraceNote);

  if (selected) {
    return <AlbumPage project={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <ViewShell catalogNumber="MR-003" title="Discography">

      {/* ── MAIN RELEASES grid ──────────────────────────────────── */}
      <SubLabel>MAIN RELEASES</SubLabel>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: 16,
          marginBottom: 32,
        }}
      >
        {main.map((proj, i) => (
          <motion.button
            key={proj.id}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            onClick={() => setSelected(proj)}
            aria-label={`Open ${proj.title}`}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.15 }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              textAlign: 'left', padding: 0, fontFamily: 'inherit',
            }}
          >
            <AlbumCover size={150} projectId={proj.id} style={{ marginBottom: 8, width: '100%' }} />
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--hi)', lineHeight: 1.3 }}>
              {proj.title}
            </div>
            <div style={{ fontSize: '0.58rem', color: 'var(--lo)', marginTop: 2 }}>
              {proj.year} · {proj.catalogNumber}
            </div>
          </motion.button>
        ))}
      </div>

      <Divider />

      {/* ── SINGLES / B-SIDES ───────────────────────────────────── */}
      <SubLabel>SINGLES & B-SIDES</SubLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {graces.map((proj, i) => (
          <motion.button
            key={proj.id}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            onClick={() => setSelected(proj)}
            style={{
              width: '100%', background: 'none', border: 'none',
              cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
              padding: '10px 12px',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--ghost)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
          >
            <AlbumCover size={36} projectId={proj.id} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--hi)' }}>{proj.title}</div>
              <div style={{ fontSize: '0.58rem', color: 'var(--lo)' }}>{proj.subtitle}</div>
            </div>
            <div style={{ fontSize: '0.58rem', color: 'var(--lo)' }}>{proj.year}</div>
          </motion.button>
        ))}
      </div>
    </ViewShell>
  );
}

/* ── Album page — opened when clicking a cover ─────────────────── */
function AlbumPage({ project: proj, onBack }: { project: Project; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: [0.2, 0.9, 0.1, 1] }}
      style={{ padding: '28px 28px 48px' }}
    >
      {/* Back */}
      <button
        onClick={onBack}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--lo)', fontSize: '0.65rem', padding: '0 0 20px 0',
          fontFamily: 'inherit', letterSpacing: '0.06em',
          display: 'flex', alignItems: 'center', gap: 6,
        }}
        aria-label="Back to discography"
      >
        ← BACK TO DISCOGRAPHY
      </button>

      {/* Header */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 28, flexWrap: 'wrap' }}>
        <AlbumCover size={160} projectId={proj.id} style={{ flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 200, paddingTop: 4 }}>
          <div className="catalog" style={{ marginBottom: 6 }}>{proj.catalogNumber}</div>
          <h2 className="title-lg" style={{ color: 'var(--accent)', marginBottom: 4 }}>{proj.title}</h2>
          <div style={{ fontSize: '0.68rem', color: 'var(--lo)', marginBottom: 16 }}>
            {proj.subtitle} · {proj.year}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--mid)', lineHeight: 1.75, maxWidth: 480 }}>
            {proj.description}
          </div>
        </div>
      </div>

      {/* Tracks (highlights) */}
      <SubLabel>TRACKS</SubLabel>
      <div style={{ marginBottom: 24 }}>
        {proj.highlights.map((h, i) => (
          <div key={i}
            style={{
              padding: '9px 12px',
              borderBottom: '1px solid var(--border)',
              display: 'grid',
              gridTemplateColumns: '24px 1fr',
              gap: 12,
              fontSize: '0.72rem',
              color: 'var(--mid)',
            }}
          >
            <span style={{ color: 'var(--lo)', fontSize: '0.6rem', paddingTop: 1 }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            {h}
          </div>
        ))}
      </div>

      {/* Credits */}
      <SubLabel>STACK / CREDITS</SubLabel>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
        {proj.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>

      {/* Links */}
      {proj.links.length > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {proj.links.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.65rem', letterSpacing: '0.06em',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
                padding: '5px 14px',
                borderRadius: 2,
                textDecoration: 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--accent-dim)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
            >
              LISTEN ON {l.label.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}
