import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { AudioEngine } from '../audio/AudioEngine';

export type SoundName =
  | 'kick' | 'snare' | 'hihat' | 'crash' | 'ride'
  | 'tom1' | 'tom2' | 'scratch' | 'vinyl_crackle'
  | 'click' | 'plug' | 'ambient';

export function useAudio() {
  const audioEnabled = useAppStore((s) => s.audioEnabled);

  const play = useCallback((sound: SoundName) => {
    if (!audioEnabled) return;
    AudioEngine.play(sound);
  }, [audioEnabled]);

  const stop = useCallback((sound: SoundName) => {
    AudioEngine.stop(sound);
  }, []);

  return { play, stop, audioEnabled };
}
