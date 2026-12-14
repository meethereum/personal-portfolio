import { useRef, useEffect, useState, useCallback } from 'react';
import { useAppStore } from '../../store/appStore';
import { tracks } from '../../data';
import { useAudio } from '../../hooks/useAudio';
import type { SectionId } from '../../types';

function useClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  );
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useProgress(isPlaying: boolean, trackIdx: number) {
  const [progress, setProgress] = useState(0);
  const rafRef   = useRef(0);
  const startRef = useRef(performance.now());

  const durations = tracks.map((t) => {
    const [m, s] = t.duration.split(':').map(Number);
    return m * 60 + s;
  });

  useEffect(() => {
    startRef.current = performance.now();
    setProgress(0);
  }, [trackIdx]);

  useEffect(() => {
    if (!isPlaying) return;
    const totalMs = durations[trackIdx] * 1000;
    function tick() {
      const elapsed = performance.now() - startRef.current;
      setProgress(Math.min(elapsed / totalMs, 1));
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, trackIdx]);

  const dur  = durations[trackIdx];
  const secs = Math.round(progress * dur);
  const fmt  = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
  return { progress, elapsed: fmt(secs), total: fmt(dur) };
}

export function Playbar() {
  const isPlaying    = useAppStore((s) => s.isPlaying);
  const setPlaying   = useAppStore((s) => s.setIsPlaying);
  const curIdx       = useAppStore((s) => s.currentTrackIndex);
  const setIdx       = useAppStore((s) => s.setCurrentTrackIndex);
  const setSection   = useAppStore((s) => s.setActiveSection);
  const audioEnabled = useAppStore((s) => s.audioEnabled);
  const setAudio     = useAppStore((s) => s.setAudioEnabled);
  const { play }     = useAudio();

  const time    = useClock();
  const { progress, elapsed, total } = useProgress(isPlaying, curIdx);
  const track   = tracks[curIdx];
  const prevIdx = (curIdx - 1 + tracks.length) % tracks.length;
  const nextIdx = (curIdx + 1) % tracks.length;

  // Vinyl rotation — direct DOM write, no re-renders
  const vinylRef = useRef<SVGSVGElement>(null);
  const rotRef   = useRef(0);
  const lastTs   = useRef(0);
  const rafRef   = useRef(0);

  useEffect(() => {
    function tick(ts: number) {
      const dt = ts - (lastTs.current || ts);
      lastTs.current = ts;
      if (isPlaying) rotRef.current = (rotRef.current + dt * 0.09) % 360;
      if (vinylRef.current) {
        vinylRef.current.style.transform = `rotate(${rotRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying]);

  const selectTrack = useCallback((idx: number) => {
    setIdx(idx);
    setSection(tracks[idx].id as SectionId);
    setPlaying(true);
    play('vinyl_crackle');
  }, [setIdx, setSection, setPlaying, play]);

  const togglePlay = useCallback(() => {
    if (!audioEnabled) setAudio(true);
    setPlaying(!isPlaying);
    play('click');
  }, [audioEnabled, isPlaying, setAudio, setPlaying, play]);

  const mode = isPlaying ? 'PLAYING' : 'PAUSED';

  // ── Powerline segment background colors ──────────────────────
  const accentBg = 'var(--accent)';
  const midBg    = 'var(--ink-3)';

  return (
    <div
      role="region"
      aria-label="Player controls"
      style={{
        height: 'var(--playbar-h)',
        display: 'flex',
        alignItems: 'stretch',
        background: 'var(--ink)',
        borderTop: '1px solid var(--border)',
        overflow: 'hidden',
        fontSize: '0.65rem',
        fontWeight: 700,
        letterSpacing: '0.04em',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* CRT scanlines */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.07) 1px, rgba(0,0,0,0.07) 2px)',
        }}
      />

      {/* ── MODE pill ─────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '0 14px 0 12px',
        background: accentBg, color: 'var(--ink)',
        position: 'relative', zIndex: 2, flexShrink: 0,
        clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)',
        paddingRight: 22,
      }}>
        <span style={{ fontSize: '0.75rem' }}>{isPlaying ? '▶' : '⏸'}</span>
        <span style={{ whiteSpace: 'nowrap' }}>{mode}</span>
      </div>

      {/* ── Mini vinyl ────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '0 14px', background: midBg, color: 'var(--mid)',
        position: 'relative', zIndex: 2, flexShrink: 0,
      }}>
        <svg ref={vinylRef} width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"
          style={{ flexShrink: 0 }}>
          <circle cx="13" cy="13" r="12" fill="var(--ink-4)" stroke="var(--border)" strokeWidth="1"/>
          {[0.4,0.6,0.8].map((r, i) => (
            <circle key={i} cx="13" cy="13" r={12*r}
              fill="none" stroke="rgba(221,232,228,0.07)" strokeWidth="0.8"/>
          ))}
          <circle cx="13" cy="13" r="3" fill="var(--accent)" fillOpacity="0.9"/>
        </svg>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--hi)', whiteSpace: 'nowrap' }}>
            {track.title}
          </div>
          <div style={{ fontSize: '0.52rem', color: 'var(--lo)' }}>{track.catalogNumber}</div>
        </div>
      </div>

      {/* ── CENTER: transport + progress ──────────────── */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 4,
        padding: '0 16px', minWidth: 0,
      }}>
        {/* Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Prev */}
          <button
            onClick={() => selectTrack(prevIdx)}
            aria-label="Previous track (k)"
            style={btnStyle('var(--mid)')}
            onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.88)'; }}
            onMouseUp={(e)   => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
          >⏮</button>

          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'var(--bone)', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0,
              color: 'var(--ink)', fontSize: '0.85rem',
              fontFamily: 'inherit',
              transition: 'transform 0.08s',
            }}
            onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.92)'; }}
            onMouseUp={(e)   => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>

          {/* Next */}
          <button
            onClick={() => selectTrack(nextIdx)}
            aria-label="Next track (j)"
            style={btnStyle('var(--mid)')}
            onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.88)'; }}
            onMouseUp={(e)   => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
          >⏭</button>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', maxWidth: 360 }}>
          <span style={{ fontSize: '0.52rem', color: 'var(--lo)', width: 26, textAlign: 'right' }}>
            {elapsed}
          </span>
          <div
            role="progressbar"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0} aria-valuemax={100}
            style={{
              flex: 1, height: 2, background: 'var(--ghost)',
              borderRadius: 1, position: 'relative',
            }}
          >
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: `${progress * 100}%`,
              background: 'var(--accent)', borderRadius: 1,
              transition: 'width 0.1s linear',
            }}/>
          </div>
          <span style={{ fontSize: '0.52rem', color: 'var(--lo)', width: 26 }}>{total}</span>
        </div>
      </div>

      {/* ── RIGHT: audio + branch + col ───────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 12px', background: midBg, color: 'var(--lo)',
        fontSize: '0.6rem', flexShrink: 0,
      }}>
        <button
          onClick={() => { setAudio(!audioEnabled); play('click'); }}
          aria-label={audioEnabled ? 'Mute' : 'Enable audio'}
          style={btnStyle(audioEnabled ? 'var(--accent)' : 'var(--ghost)')}
        >
          {audioEnabled ? '♪' : '♩'}
        </button>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          ⎇ main
        </span>
        <span>
          {String(curIdx + 1).padStart(2,'0')}:{Math.round(progress * 99).toString().padStart(2,'0')}
        </span>
      </div>

      {/* ── Clock segment ─────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '0 12px 0 20px', flexShrink: 0,
        background: accentBg, color: 'var(--ink)',
        clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%)',
      }}>
        <span>⏱</span>
        <span style={{ fontWeight: 700 }}>{time}</span>
      </div>
    </div>
  );
}

function btnStyle(color: string): React.CSSProperties {
  return {
    background: 'none', border: 'none', cursor: 'pointer',
    color, fontSize: '1rem', fontFamily: 'inherit',
    padding: '2px 4px', borderRadius: 2,
    transition: 'color 0.1s, transform 0.08s',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };
}
