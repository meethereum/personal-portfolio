import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAppStore } from './store/appStore';
import { tracks } from './data';
import type { SectionId } from './types';

import { Sidebar }      from './components/Layout/Sidebar';
import { MobileNav }    from './components/Layout/MobileNav';
import { MainContent }  from './components/Layout/MainContent';
import { Playbar }      from './components/Layout/Playbar';
import { BootScreen }   from './components/Boot/BootScreen';

export default function App() {
  const bootDone         = useAppStore((s) => s.bootDone);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const setCurrentTrack  = useAppStore((s) => s.setCurrentTrackIndex);
  const setIsPlaying     = useAppStore((s) => s.setIsPlaying);
  const currentIdx       = useAppStore((s) => s.currentTrackIndex);

  // Hash deep-link on load
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as SectionId;
    const valid: SectionId[] = ['intro','experience','projects','skills','achievements','opensource','publications','contact','blogs'];
    if (valid.includes(hash)) {
      const idx = tracks.findIndex((t) => t.id === hash);
      setActiveSection(hash);
      if (idx !== -1) setCurrentTrack(idx);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard shortcuts: j = next, k = prev, space = play/pause, section letters
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === ' ') {
        e.preventDefault();
        const { isPlaying, setIsPlaying: sip } = useAppStore.getState();
        sip(!isPlaying);
        return;
      }
      if (e.key === 'j') {
        e.preventDefault();
        const next = (currentIdx + 1) % tracks.length;
        setCurrentTrack(next);
        setActiveSection(tracks[next].id as SectionId);
        setIsPlaying(true);
        return;
      }
      if (e.key === 'k') {
        e.preventDefault();
        const prev = (currentIdx - 1 + tracks.length) % tracks.length;
        setCurrentTrack(prev);
        setActiveSection(tracks[prev].id as SectionId);
        setIsPlaying(true);
        return;
      }

      // Single-letter section shortcuts
      const hit = tracks.find((t) => t.shortcut.toLowerCase() === e.key.toLowerCase());
      if (hit) {
        e.preventDefault();
        const idx = tracks.indexOf(hit);
        setActiveSection(hit.id as SectionId);
        setCurrentTrack(idx);
        setIsPlaying(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIdx, setActiveSection, setCurrentTrack, setIsPlaying]);

  return (
    <>
      {/* Boot screen — renders on top until dismissed */}
      <AnimatePresence>
        {!bootDone && <BootScreen key="boot" />}
      </AnimatePresence>

      {/* Main app shell */}
      <div
        className="flex flex-col h-screen overflow-hidden"
        style={{ background: 'var(--ink)' }}
        aria-hidden={!bootDone}
      >
        {/* Light leaks — ambient behind panels */}
        <div
          aria-hidden="true"
          className="light-leak leak-amber"
          style={{ width: 400, height: 400, top: '10%', left: '5%' }}
        />
        <div
          aria-hidden="true"
          className="light-leak leak-verm"
          style={{ width: 320, height: 320, bottom: '15%', right: '10%', animationDelay: '10s' }}
        />

        <div className="flex flex-1 min-h-0" style={{ gap: 'var(--gap)' }}>
          <Sidebar />
          <MainContent />
        </div>

        <Playbar />
        <MobileNav />
      </div>
    </>
  );
}
