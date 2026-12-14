import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SectionId } from '../types';

interface AppState {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;

  isPlaying: boolean;
  setIsPlaying: (v: boolean) => void;

  currentTrackIndex: number;
  setCurrentTrackIndex: (i: number) => void;

  audioEnabled: boolean;
  setAudioEnabled: (v: boolean) => void;

  bootDone: boolean;
  setBootDone: (v: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeSection: 'intro',
      setActiveSection: (id) => {
        set({ activeSection: id });
        window.location.hash = id;
      },

      isPlaying: false,
      setIsPlaying: (v) => set({ isPlaying: v }),

      currentTrackIndex: 0,
      setCurrentTrackIndex: (i) => set({ currentTrackIndex: i }),

      // Audio stays off until user first clicks — opt-in
      audioEnabled: false,
      setAudioEnabled: (v) => set({ audioEnabled: v }),

      bootDone: false,
      setBootDone: (v) => set({ bootDone: v }),
    }),
    {
      name: 'mr-v3',
      partialize: (s) => ({
        audioEnabled: s.audioEnabled,
        activeSection: s.activeSection,
        bootDone: s.bootDone,
      }),
    }
  )
);
