/**
 * motion.ts — global animation tokens.
 * Import from here, never inline magic numbers.
 */

// ── Easing ────────────────────────────────────────────────────
export const ease = {
  snap:   [0.2, 0.9, 0.1, 1]   as [number,number,number,number],
  heavy:  [0.7, 0.0, 0.2, 1]   as [number,number,number,number],
  out:    [0.0, 0.0, 0.2, 1]   as [number,number,number,number],
  in:     [0.4, 0.0, 1.0, 1]   as [number,number,number,number],
  linear: [0.0, 0.0, 1.0, 1]   as [number,number,number,number],
};

// ── Spring ────────────────────────────────────────────────────
export const spring = {
  default: { type: 'spring' as const, stiffness: 260, damping: 22 },
  bouncy:  { type: 'spring' as const, stiffness: 400, damping: 18 },
  slow:    { type: 'spring' as const, stiffness: 120, damping: 20 },
};

// ── Durations (seconds) ───────────────────────────────────────
export const dur = {
  micro: 0.12,
  ui:    0.28,
  scene: 0.70,
  hero:  1.40,
};

// ── Stagger ───────────────────────────────────────────────────
export const stagger = {
  fast:   0.04,
  normal: 0.06,
  slow:   0.10,
};

// ── Framer Motion variants ────────────────────────────────────
export const fadeUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * stagger.normal, duration: dur.ui, ease: ease.snap },
  }),
};

export const needleSkip = {
  exit:   { opacity: 0, y: -24, transition: { duration: dur.micro, ease: ease.in } },
  enter:  { opacity: 0, y: 16  },
  animate:{ opacity: 1, y: 0,   transition: { duration: dur.ui, ease: ease.snap } },
};

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1,   transition: { duration: dur.ui, ease: ease.snap } },
};
