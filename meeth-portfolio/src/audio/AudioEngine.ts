/**
 * AudioEngine — thin Howler.js wrapper.
 *
 * All sounds are lazy-loaded (never fetched until first play).
 * Audio is globally OFF until the user enables it via SoundToggle.
 *
 * Asset URLs point to royalty-free CC0 samples hosted on a CDN.
 * Replace with /public/audio/*.mp3 paths once you download the files.
 * See ASSETS.md for exact sources.
 */
import { Howl } from 'howler';

type SoundName =
  | 'kick'
  | 'snare'
  | 'hihat'
  | 'crash'
  | 'ride'
  | 'tom1'
  | 'tom2'
  | 'scratch'
  | 'vinyl_crackle'
  | 'click'
  | 'plug'
  | 'ambient';

// Map sound name → public asset path.
// Files live in /public/audio/. If a file is missing the engine silently skips it.
const SOUND_URLS: Record<SoundName, string> = {
  kick:          `${import.meta.env.BASE_URL}audio/kick.mp3`,
  snare:         `${import.meta.env.BASE_URL}audio/snare.mp3`,
  hihat:         `${import.meta.env.BASE_URL}audio/hihat.mp3`,
  crash:         `${import.meta.env.BASE_URL}audio/crash.mp3`,
  ride:          `${import.meta.env.BASE_URL}audio/ride.mp3`,
  tom1:          `${import.meta.env.BASE_URL}audio/tom1.mp3`,
  tom2:          `${import.meta.env.BASE_URL}audio/tom2.mp3`,
  scratch:       `${import.meta.env.BASE_URL}audio/scratch.mp3`,
  vinyl_crackle: `${import.meta.env.BASE_URL}audio/vinyl_crackle.mp3`,
  click:         `${import.meta.env.BASE_URL}audio/click.mp3`,
  plug:          `${import.meta.env.BASE_URL}audio/plug.mp3`,
  ambient:       `${import.meta.env.BASE_URL}audio/ambient_loop.mp3`,
};

const VOLUMES: Partial<Record<SoundName, number>> = {
  ambient:       0.35,
  vinyl_crackle: 0.25,
  click:         0.5,
};

class _AudioEngine {
  private pool: Map<SoundName, Howl> = new Map();

  private load(name: SoundName): Howl | null {
    if (this.pool.has(name)) return this.pool.get(name)!;

    const url = SOUND_URLS[name];
    const howl = new Howl({
      src: [url],
      volume: VOLUMES[name] ?? 0.7,
      loop: name === 'ambient',
      preload: false,
      onloaderror: (_id, err) => {
        // Silently ignore missing asset — portfolio still functions
        console.warn(`[AudioEngine] could not load "${name}":`, err);
      },
    });

    this.pool.set(name, howl);
    return howl;
  }

  play(name: SoundName) {
    try {
      const howl = this.load(name);
      if (!howl) return;
      // For one-shot sounds, stop any currently playing instance first
      if (name !== 'ambient') howl.stop();
      howl.play();
    } catch {
      // Web Audio unlock race — safe to ignore
    }
  }

  stop(name: SoundName) {
    this.pool.get(name)?.stop();
  }

  stopAll() {
    this.pool.forEach((h) => h.stop());
  }
}

export const AudioEngine = new _AudioEngine();
