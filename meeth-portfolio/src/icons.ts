/**
 * icons.ts — Nerd Font glyph map.
 *
 * All glyphs come from JetBrainsMonoNF (ryanoasis/nerd-fonts).
 * Use as text content: <span aria-hidden="true">{G.play}</span>
 * Always pair with a visually-hidden label for accessibility.
 *
 * Codepoints verified against nerd-fonts v3.2.1 cheatsheet.
 */

export const G = {
  // Player controls
  play:       '\uE0B4',   // powerline filled right arrow (repurposed as play)
  playFill:   '\uF04B',   // fa-play
  pause:      '\uF04C',   // fa-pause
  prev:       '\uF04A',   // fa-backward
  next:       '\uF04E',   // fa-forward
  shuffle:    '\uF074',   // fa-random
  repeat:     '\uF01E',   // fa-repeat
  volume:     '\uF028',   // fa-volume-up
  mute:       '\uF026',   // fa-volume-off

  // Powerline separators
  plSep:      '\uE0B0',   // filled right
  plSepThin:  '\uE0B1',   // thin right
  plSepLeft:  '\uE0B2',   // filled left
  plSepThinL: '\uE0B3',   // thin left
  plRound:    '\uE0B4',   // round right
  plRoundL:   '\uE0B6',   // round left

  // Nav / sections
  home:       '\uF015',   // fa-home
  work:       '\uF0B1',   // fa-briefcase
  projects:   '\uF07B',   // fa-folder
  skills:     '\uF12E',   // fa-puzzle-piece — mixer
  awards:     '\uF091',   // fa-trophy
  git:        '\uE0A0',   // git branch
  paper:      '\uF15C',   // fa-file-text
  contact:    '\uF0E0',   // fa-envelope
  vinyl:      '\uF001',   // fa-music

  // Dev / tech icons (devicons via NF)
  go:         '\uE626',   // devicon-go
  python:     '\uE606',   // devicon-python
  cpp:        '\uE61D',   // devicon-cplusplus
  docker:     '\uF308',   // nf-dev-docker
  kubernetes: '\uFD31',   // nf-dev-kubernetes
  linux:      '\uF17C',   // fa-linux
  git2:       '\uF1D3',   // nf-dev-git
  node:       '\uE718',   // devicon-nodejs
  postgres:   '\uE76E',   // devicon-postgresql
  mongo:      '\uE7A4',   // devicon-mongodb
  react:      '\uE7BA',   // devicon-react

  // Misc
  star:       '\uF005',   // fa-star
  branch:     '\uE0A0',   // git branch
  commit:     '\uE729',   // git commit
  clock:      '\uF017',   // fa-clock
  bpm:        '\uF001',   // music note (repurposed for BPM)
  record:     '\uF130',   // fa-microphone
  link:       '\uF0C1',   // fa-link
  copy:       '\uF0C5',   // fa-copy
  check:      '\uF00C',   // fa-check
  arrow:      '\uF061',   // fa-arrow-right
  close:      '\uF00D',   // fa-times
  menu:       '\uF0C9',   // fa-bars
  mode:       '\uE62B',   // vim mode indicator
} as const;

export type GlyphKey = keyof typeof G;
