# ASSETS.md — Meethereum Records Portfolio

All assets are either original code, CC0, or permissively licensed (SIL OFL 1.1).

---

## FONTS — JetBrainsMono Nerd Font

**License:** SIL Open Font License 1.1  
**Source:** https://github.com/ryanoasis/nerd-fonts/releases  
**Used for:** Every character on screen — body, titles, icons, glyphs

### Download & self-host

```bash
mkdir -p /tmp/jbm
curl -Lo /tmp/JetBrainsMono.tar.xz \
  https://github.com/ryanoasis/nerd-fonts/releases/download/v3.2.1/JetBrainsMono.tar.xz
tar -xf /tmp/JetBrainsMono.tar.xz -C /tmp/jbm/

mkdir -p public/fonts
cp /tmp/jbm/JetBrainsMonoNerdFont-Regular.ttf   public/fonts/
cp /tmp/jbm/JetBrainsMonoNerdFont-Bold.ttf       public/fonts/
cp /tmp/jbm/JetBrainsMonoNerdFont-ExtraBold.ttf  public/fonts/
cp /tmp/jbm/JetBrainsMonoNerdFont-Italic.ttf     public/fonts/
```

The CSS references `.ttf` (truetype format). Browsers load TTF natively — no conversion needed.
If you want smaller files, convert to woff2 with `woff2_compress` and update the `format()` hint in `src/index.css`.

---

## AUDIO SAMPLES — CC0 / Royalty-Free

Place files in `public/audio/`. Missing files are silently skipped.

| Filename              | Description            | Source (CC0)                                                       |
|-----------------------|------------------------|--------------------------------------------------------------------|
| `vinyl_crackle.mp3`   | Needle drop crackle    | https://freesound.org/people/lebaston100/sounds/196276/            |
| `click.mp3`           | UI click               | https://freesound.org/people/Raclure/sounds/483598/                |
| `ambient_loop.mp3`    | Lo-fi ambient loop     | https://freesound.org/people/klankbeeld/sounds/564380/             |
| `plug.mp3`            | Jack plug sound        | https://freesound.org/people/junkfood2121/sounds/264140/           |

All Freesound items listed are CC0 — verify license on the individual page before use.
Encode at 64 kbps to keep each file under 100 KB:

```bash
ffmpeg -i input.wav -b:a 64k -ar 44100 public/audio/vinyl_crackle.mp3
```

---

## LIBRARIES

| Library        | Version | License  | URL                              |
|----------------|---------|----------|----------------------------------|
| React          | 18      | MIT      | https://react.dev                |
| Vite           | 5       | MIT      | https://vitejs.dev               |
| TypeScript     | 5       | Apache 2 | https://typescriptlang.org       |
| Tailwind CSS   | 3       | MIT      | https://tailwindcss.com          |
| Framer Motion  | 11      | MIT      | https://www.framer.com/motion    |
| Howler.js      | 2       | MIT      | https://howlerjs.com             |
| Zustand        | 4       | MIT      | https://github.com/pmndrs/zustand|

---

## DESIGN REFERENCES

The Pink Floyd prism aesthetic is an original visual homage.
No Pink Floyd logo, album art, song titles, or audio is reproduced.
Meethereum Records is an original fictional label name.
