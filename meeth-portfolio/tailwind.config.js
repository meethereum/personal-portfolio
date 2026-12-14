/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink:        '#0a0d0f',
        'ink-2':    '#111518',
        'ink-3':    '#181d21',
        'ink-4':    '#202830',
        bone:       '#dde8e4',
        'bone-dim': '#8fa89f',
        amber:      '#4fc38a',
        'amber-dim':'#1f5c3f',
        vermilion:  '#3b8ecf',
        'verm-dim': '#1a3d5c',
        hi:         '#dde8e4',
        mid:        'rgba(221,232,228,0.6)',
        lo:         'rgba(221,232,228,0.3)',
        ghost:      'rgba(221,232,228,0.1)',
        green:      '#4fc38a',
      },
      fontFamily: {
        mono: ['"JetBrainsMonoNF"', '"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        '3xs': ['0.5rem',   { lineHeight: '0.75rem' }],
      },
    },
  },
  plugins: [],
}
