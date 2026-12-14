import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { person, tracks } from '../../data';
import { Divider, PaperPanel, SubLabel } from './ViewShell';
import { AlbumCover } from '../Brand/AlbumCover';
import { fadeUp } from '../../motion';
import type { SectionId } from '../../types';

// ── Typewriter hook ────────────────────────────────────────────
function useTypewriter(text: string, delay = 0, speed = 28) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    setDisplayed('');
    setDone(false);
    const t = setTimeout(() => {
      const id = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(id); setDone(true); }
      }, speed);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, [inView, text, delay, speed]);

  return { displayed, done, ref };
}

// ── Spinning vinyl ─────────────────────────────────────────────
function SpinningVinyl() {
  const isPlaying = useAppStore((s) => s.isPlaying);
  const vinylRef  = useRef<SVGSVGElement>(null);
  const rotRef    = useRef(0);
  const lastTs    = useRef(0);
  const rafRef    = useRef(0);
  // Always spin — just faster when playing
  const speedRef  = useRef(0.04);

  useEffect(() => {
    const target = isPlaying ? 0.08 : 0.025;
    function tick(ts: number) {
      const dt = ts - (lastTs.current || ts);
      lastTs.current = ts;
      // Ease speed toward target
      speedRef.current += (target - speedRef.current) * 0.03;
      rotRef.current = (rotRef.current + dt * speedRef.current) % 360;
      if (vinylRef.current) {
        vinylRef.current.style.transform = `rotate(${rotRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying]);

  return (
    <svg
      ref={vinylRef}
      width="96" height="96" viewBox="0 0 96 96"
      aria-hidden="true"
      style={{ flexShrink: 0, filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.5))' }}
    >
      {/* Outer disc */}
      <circle cx="48" cy="48" r="46" fill="#0e0e12" stroke="rgba(221,232,228,0.07)" strokeWidth="1"/>
      {/* Grooves */}
      {[0.3,0.4,0.5,0.6,0.7,0.8,0.88,0.95].map((r, i) => (
        <circle key={i} cx="48" cy="48" r={46 * r}
          fill="none" stroke="rgba(221,232,228,0.05)" strokeWidth="0.8"/>
      ))}
      {/* Label area */}
      <circle cx="48" cy="48" r="16" fill="var(--ink-3, #181d21)"
        stroke="rgba(79,195,138,0.3)" strokeWidth="1"/>
      {/* Label text — tiny */}
      <text x="48" y="45" textAnchor="middle"
        style={{ fontSize: '4px', fill: 'rgba(221,232,228,0.5)', fontFamily: 'monospace', letterSpacing: '0.5px' }}>
        MEETHEREUM
      </text>
      <text x="48" y="51" textAnchor="middle"
        style={{ fontSize: '3px', fill: 'rgba(79,195,138,0.6)', fontFamily: 'monospace', letterSpacing: '0.3px' }}>
        RECORDS
      </text>
      {/* Spindle */}
      <circle cx="48" cy="48" r="2.5" fill="var(--accent, #4fc38a)" fillOpacity="0.9"/>
    </svg>
  );
}

// ── Typewriter paragraph ───────────────────────────────────────
function TypeParagraph({
  text, delay, style,
}: { text: string; delay: number; style?: React.CSSProperties }) {
  const { displayed, done, ref } = useTypewriter(text, delay, 22);

  return (
    <div ref={ref} style={{ position: 'relative', ...style }}>
      <span>{displayed}</span>
      {!done && (
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block', width: '0.5em', height: '1em',
            background: 'var(--accent)',
            verticalAlign: 'text-bottom',
            marginLeft: 2,
            animation: 'cursorBlink 0.6s step-end infinite',
          }}
        />
      )}
    </div>
  );
}

// ── Main view ──────────────────────────────────────────────────
export function HomeView() {
  const setSection = useAppStore((s) => s.setActiveSection);
  const setIdx     = useAppStore((s) => s.setCurrentTrackIndex);
  const setPlaying = useAppStore((s) => s.setIsPlaying);
  const totalDuration = tracks.reduce((total, track) => {
    const [minutes, seconds] = track.duration.split(':').map(Number);
    return total + minutes * 60 + seconds;
  }, 0);
  const durationLabel = `${Math.floor(totalDuration / 60)}:${String(totalDuration % 60).padStart(2, '0')}`;

  function open(id: SectionId, idx: number) {
    setIdx(idx);
    setSection(id);
    setPlaying(true);
  }

  const PARAS = [
    { text: "Hi, I'm Meeth. I like computers, loud guitars and fixing things that were working fine until I touched them. I consider myself curious, driven, and someone who likes to get things done.", delay: 80 },
    { text: "I'll listen to Pink Floyd while I do all of it, usually on loop, usually too loud.", delay: 600 },
    { text: "This site is where I keep what I've built and learned so far: the things that worked, the things that broke, and the things that broke and then worked. Some of it is serious, some of it is just fun. Poke around.", delay: 1100 },
  ];

  return (
    <div style={{ padding: '28px 28px 48px' }}>

      {/* ── ALBUM HERO ──────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 36 }}>
        {/* Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.2, 0.9, 0.1, 1] }}
        >
          <AlbumCover size={200} />
        </motion.div>

        {/* Album metadata */}
        <div style={{ flex: 1, minWidth: 220, paddingTop: 8 }}>
          <motion.div className="title-xl" custom={0} variants={fadeUp}
            initial="hidden" animate="visible" style={{ marginBottom: 4 }}>
            <a
              className="hero-title-link"
              href="https://www.youtube.com/watch?v=Jh20cMEgvqc&list=RDJh20cMEgvqc&start_radio=1"
              target="_blank"
              rel="noopener noreferrer"
              title="Go to the original song by Pink Floyd"
              aria-label="Go to the original song by Pink Floyd: Welcome to the Machine"
              style={{ color: 'inherit', textDecoration: 'none' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.8'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
            >
              Welcome to the Machine
            </a>
          </motion.div>

          <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible"
            style={{ fontSize: '0.85rem', color: 'var(--mid)', marginBottom: 16 }}>
            {person.name}
          </motion.div>

          <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible"
            style={{ fontSize: '0.62rem', color: 'var(--lo)', lineHeight: 2 }}>
            <div>Meethereum Records · 2026</div>
            <div>{tracks.length} tracks · {durationLabel}</div>
            <div>{tracks[0].catalogNumber} — {tracks[tracks.length - 1].catalogNumber}</div>
          </motion.div>

          <motion.button custom={3} variants={fadeUp} initial="hidden" animate="visible"
            onClick={() => open('experience', 1)} whileTap={{ scale: 0.96 }}
            style={{
              marginTop: 20, padding: '8px 20px',
              background: 'var(--accent)', color: 'var(--ink)',
              border: 'none', borderRadius: 2,
              fontSize: '0.7rem', fontWeight: 700,
              letterSpacing: '0.08em', cursor: 'pointer', fontFamily: 'inherit',
            }}
            aria-label="Start the tour"
          >
            ▶  PLAY ALBUM
          </motion.button>
        </div>
      </div>

      {/* ── INTRO — vinyl + typewriter ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        style={{
          display: 'flex',
          gap: 28,
          alignItems: 'flex-start',
          marginBottom: 36,
          padding: '24px',
          border: '1px solid var(--border)',
          background: 'var(--ink-3)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow behind vinyl */}
        <div aria-hidden="true" style={{
          position: 'absolute', left: -20, top: -20,
          width: 160, height: 160, borderRadius: '50%',
          background: 'var(--accent)',
          opacity: 0.03,
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />

        {/* Spinning vinyl */}
        <div style={{ flexShrink: 0, paddingTop: 4 }}>
          <SpinningVinyl />
        </div>

        {/* Typewriter text */}
        <div style={{
          fontSize: '0.82rem', color: 'var(--mid)', lineHeight: 2,
          flex: 1, minWidth: 0,
        }}>
          {PARAS.map(({ text, delay }, i) => (
            <TypeParagraph
              key={i}
              text={text}
              delay={delay}
              style={{ marginBottom: i < PARAS.length - 1 ? '0.9em' : 0 }}
            />
          ))}

          {/* "Press play" — pulses like a speaker */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 6.5, duration: 0.5 }}
            style={{ marginTop: '1em' }}
          >
            <motion.span
              animate={{
                textShadow: [
                  '0 0 0px var(--accent)',
                  '0 0 12px var(--accent)',
                  '0 0 0px var(--accent)',
                ],
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                color: 'var(--accent)', fontWeight: 700,
                letterSpacing: '0.04em', cursor: 'pointer',
              }}
              onClick={() => open('experience', 1)}
              role="button"
              tabIndex={0}
              aria-label="Start the tour"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') open('experience', 1); }}
            >
              Press play. ▶
            </motion.span>
          </motion.p>
        </div>
      </motion.div>

      <Divider />

      {/* ── TRACKLIST TABLE ─────────────────────────────────────── */}
      <SubLabel>TRACKLIST</SubLabel>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '32px 1fr 1fr 52px',
        gap: '0 12px',
        padding: '4px 8px',
        borderBottom: '1px solid var(--border)',
        marginBottom: 4,
      }}>
        {['#', 'TITLE', 'CATALOG', 'TIME'].map((h) => (
          <div key={h} className="label-xs" style={{ textAlign: h === 'TIME' ? 'right' : 'left' }}>
            {h}
          </div>
        ))}
      </div>

      {tracks.map((track, i) => (
        <motion.button
          key={track.id}
          className="track-row"
          onClick={() => open(track.id as SectionId, i)}
          custom={i}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.12 }}
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '32px 1fr 1fr 52px',
            gap: '0 12px',
            padding: '9px 8px',
            background: 'none', border: 'none',
            borderBottom: '1px solid var(--border)',
            borderLeft: '2px solid transparent',
            cursor: 'pointer', textAlign: 'left',
            fontFamily: 'inherit', alignItems: 'center',
            transition: 'background 0.12s, border-color 0.12s',
          }}
          onMouseEnter={(e) => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.background = 'var(--ghost)';
            b.style.borderLeftColor = 'var(--accent)';
          }}
          onMouseLeave={(e) => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.background = 'none';
            b.style.borderLeftColor = 'transparent';
          }}
          aria-label={`Open ${track.title}`}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="track-num"
              style={{ fontSize: '0.6rem', color: 'var(--lo)', width: '100%', textAlign: 'center' }}>
              {track.number}
            </span>
            <span className="play-glyph"
              style={{ fontSize: '0.7rem', width: '100%', justifyContent: 'center' }}
              aria-hidden="true">
              ▶
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--hi)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {track.title}
          </div>
          <div style={{ fontSize: '0.62rem', color: 'var(--lo)' }}>
            {track.catalogNumber}
          </div>
          <div style={{ fontSize: '0.62rem', color: 'var(--lo)', textAlign: 'right' }}>
            {track.duration}
          </div>
        </motion.button>
      ))}

      <Divider />

      {/* ── CREDITS ─────────────────────────────────────────────── */}
      <SubLabel>CREDITS</SubLabel>
      <PaperPanel>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '10px 24px', fontSize: '0.68rem', lineHeight: 1.7,
        }}>
          {[
            ['Written by',  person.name],
            ['Produced on', 'Arch Linux · Hyprland · Neovim'],
          ].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontStyle: 'italic', opacity: 0.5, fontSize: '0.58rem' }}>{k}</div>
              <div style={{ fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
      </PaperPanel>
    </div>
  );
}
