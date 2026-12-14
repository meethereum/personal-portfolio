import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { useAudio } from '../../hooks/useAudio';
import { ease, dur } from '../../motion';

const WORDMARK = 'meethereum';
const LABEL    = 'RECORDS  ·  WELCOME TO THE MACHINE';

export function BootScreen() {
  const setBootDone = useAppStore((s) => s.setBootDone);
  const { play }    = useAudio();

  const [phase, setPhase] = useState<'line' | 'vinyl' | 'needle' | 'type' | 'done'>('line');
  const [typed, setTyped] = useState('');
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    // Phase timeline
    const t1 = setTimeout(() => setPhase('vinyl'),  400);   // line drawn → vinyl scales in
    const t2 = setTimeout(() => setPhase('needle'), 1000);  // vinyl → needle drops
    const t3 = setTimeout(() => {
      play('vinyl_crackle');
      setPhase('type');
    }, 1600);                                                 // needle → crackle + type
    const t4 = setTimeout(() => setShowLabel(true), 2200);  // label appears
    const t5 = setTimeout(() => {
      setPhase('done');
      setBootDone(true);
    }, 2800);

    return () => { [t1,t2,t3,t4,t5].forEach(clearTimeout); };
  }, [play, setBootDone]);

  // Typewriter effect
  useEffect(() => {
    if (phase !== 'type') return;
    let i = 0;
    const id = setInterval(() => {
      setTyped(WORDMARK.slice(0, i + 1));
      i++;
      if (i >= WORDMARK.length) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <motion.div
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: dur.ui, ease: ease.in }}
    >
      {/* Amber scan line */}
      <AnimatePresence>
        {phase === 'line' && (
          <motion.div
            key="line"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: ease.snap }}
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: 1,
              background: 'var(--amber)',
              transformOrigin: 'left',
            }}
          />
        )}
      </AnimatePresence>

      {/* Vinyl record */}
      <AnimatePresence>
        {(phase === 'vinyl' || phase === 'needle' || phase === 'type') && (
          <motion.div
            key="vinyl"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: 360 }}
            transition={{
              scale:   { duration: 0.5, ease: ease.snap },
              opacity: { duration: 0.3 },
              rotate:  { duration: 2, ease: 'linear', repeat: Infinity },
            }}
            style={{ position: 'absolute', top: '50%', left: '50%', marginLeft: -60, marginTop: -60 }}
          >
            <BootVinyl />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Needle arm */}
      <AnimatePresence>
        {(phase === 'needle' || phase === 'type') && (
          <motion.div
            key="needle"
            initial={{ rotate: -30, originX: 1, originY: 0, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
            style={{
              position: 'absolute',
              top: 'calc(50% - 80px)',
              left: 'calc(50% + 20px)',
              width: 70,
              height: 3,
              background: 'var(--bone-dim)',
              borderRadius: 2,
              transformOrigin: 'right center',
            }}
          />
        )}
      </AnimatePresence>

      {/* Wordmark typewriter */}
      <AnimatePresence>
        {(phase === 'type') && (
          <motion.div
            key="wordmark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            style={{ position: 'absolute', bottom: '30%', textAlign: 'center' }}
          >
            <div
              style={{
                fontSize: '2.2rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--bone)',
                fontFamily: 'JetBrainsMonoNF, JetBrains Mono, monospace',
              }}
              className="boot-cursor"
            >
              {typed}
            </div>
            <AnimatePresence>
              {showLabel && (
                <motion.div
                  key="label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    color: 'var(--amber)',
                    marginTop: 6,
                    fontFamily: 'JetBrainsMonoNF, JetBrains Mono, monospace',
                  }}>
                    {LABEL}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip */}
      <button
        onClick={() => { setBootDone(true); }}
        style={{
          position: 'absolute', bottom: 24, right: 24,
          color: 'var(--lo)', fontSize: '0.6rem', letterSpacing: '0.1em',
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'JetBrainsMonoNF, JetBrains Mono, monospace',
        }}
      >
        SKIP
      </button>
    </motion.div>
  );
}

function BootVinyl() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="58" fill="#1e1a16" stroke="rgba(242,169,0,0.3)" strokeWidth="1" />
      {[0.3, 0.42, 0.54, 0.66, 0.78, 0.9].map((r, i) => (
        <circle key={i} cx="60" cy="60" r={58 * r}
          fill="none" stroke="rgba(233,225,208,0.06)" strokeWidth="1" />
      ))}
      <circle cx="60" cy="60" r="16" fill="#161310" stroke="rgba(242,169,0,0.4)" strokeWidth="1" />
      <circle cx="60" cy="60" r="4" fill="var(--amber)" />
    </svg>
  );
}
