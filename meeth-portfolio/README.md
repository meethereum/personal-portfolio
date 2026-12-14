# Meeth Panjwani: Live at the Cluster

A music-themed interactive portfolio. The visitor lands on a dark stage/studio,
navigates via a spinning turntable, drumset, and staff notation timeline, and
encounters a hidden Hyprland-styled terminal easter egg.

---

## Quick Start

```bash
cd meeth-portfolio
npm install
npm run dev
```

Open http://localhost:5173.

## Production Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the build locally
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages (all static).

### Vercel (recommended)

```bash
npx vercel --prod
```

### GitHub Pages

Add `base: '/your-repo-name/'` to `vite.config.ts`, then:

```bash
npm run build
npx gh-pages -d dist
```

---

## Adding Audio Samples

1. Download CC0 drum samples listed in `ASSETS.md`.
2. Place them in `public/audio/` with the exact filenames listed.
3. The `AudioEngine` will pick them up automatically on first play.
4. If a file is missing, the engine logs a warning and silently skips it — the UI still works.

```
public/
└── audio/
    ├── kick.mp3
    ├── snare.mp3
    ├── hihat.mp3
    ├── crash.mp3
    ├── ride.mp3
    ├── tom1.mp3
    ├── tom2.mp3
    ├── scratch.mp3
    ├── vinyl_crackle.mp3
    ├── click.mp3
    ├── plug.mp3
    └── ambient_loop.mp3
```

Compress to under 100 KB each:

```bash
ffmpeg -i input.wav -b:a 64k public/audio/kick.mp3
```

---

## Adding a Photo

Replace the "M" placeholder on the vinyl label with a real headshot:

1. Add `public/photo.jpg` (square, ≥ 200×200 px).
2. In `src/components/Turntable/Vinyl.tsx`, replace the `<circle>` placeholder with:

```tsx
<image
  href="/photo.jpg"
  x={CENTER - 22} y={CENTER - 8}
  width={44} height={44}
  clipPath="url(#photoClip)"
/>
```

And add a `<clipPath id="photoClip"><circle cx={CENTER} cy={CENTER+14} r={22} /></clipPath>` to `<defs>`.

---

## Swapping Content

All content lives in `src/data.ts`. Edit `person`, `experience`, `projects`,
`skillGroups`, `achievements`, `publications`, and `terminalCommands`.
No other file needs to change for content updates.

---

## Keyboard Shortcuts

| Key       | Action |
|-----------|--------|
| `` ` `` / `~` | Open/close hidden terminal |
| `Esc`     | Close active panel / terminal |
| `E`       | Open Experience |
| `P`       | Open Projects |
| `K`       | Open Skills (hi-hat) |
| `A`       | Open Achievements |
| `C`       | Open Contact |
| `S`       | Open Snare (Projects) |
| `H`       | Hi-hat (Skills) |
| `1`       | Tom 1 (Open Source) |
| `2`       | Tom 2 (Publications) |
| `R`       | Ride (Contact) |

---

## Architecture

```
src/
├── App.tsx              — root layout, keyboard wiring, route-by-hash
├── data.ts              — single source of truth for all content
├── types.ts             — shared TypeScript interfaces
├── store/appStore.ts    — Zustand (audio toggle, active section, plain view, terminal)
├── audio/AudioEngine.ts — Howler.js lazy pool, 11 sound slots
├── hooks/               — useAudio, useSection, useReducedMotion
├── components/
│   ├── Turntable/       — Vinyl (SVG+RAF), Tonearm (draggable), Tracklist
│   ├── Drumset/         — SVG kit, DrumPiece, keyboard shortcuts
│   ├── SectionPanel/    — slide-in panel + 8 section content components
│   ├── StaffTimeline/   — horizontal SVG staff, scrollable playhead, NoteCard
│   ├── Mixer/           — Fader, Knob, crossfader, project highlight
│   ├── GoldWall/        — flippable gold disc awards
│   ├── Encore/          — patch cable contact
│   ├── Terminal/        — Hyprland-styled terminal easter egg
│   ├── PlainView/       — clean white résumé layout
│   ├── FloatingMiniKit/ — sticky mini drum pad
│   ├── BPMCounter/      — animated LeetCode rating ticker
│   └── UI/              — SoundToggle, PlainViewToggle, HintOverlay
```

---

## Accessibility

- All instruments have `aria-label` attributes.
- Tonearm is a `role="slider"` with arrow-key support.
- Drum pieces are `role="button"` with keyboard Enter/Space.
- SectionPanel traps focus and restores it on close.
- `prefers-reduced-motion` disables all animations and prism beams.
- "Skip to plain résumé view" skip link at the top of the page.
- Plain view is a fully keyboard-navigable, screen-reader-friendly résumé.

---

## Performance Notes

- Audio is lazy-loaded (Howler `preload: false`) — never fetched until first play.
- Code-split by Rollup: vendor / motion / gsap / audio chunks.
- Prism beams are CSS `animation` on `div` elements — no JS in the render loop.
- Vinyl rotation uses `requestAnimationFrame` writing directly to SVG `transform` — no React re-renders during spin.
- Target: Lighthouse Performance ≥ 90 on desktop.

---

## License

MIT. Content (name, bio, achievements) belongs to Meeth Panjwani.
See `ASSETS.md` for per-asset licenses.
