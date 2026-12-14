import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillGroups, concepts } from '../../data';
import { ViewShell, SubLabel, Divider } from './ViewShell';

export function SkillsView() {
  const [faders, setFaders] = useState(() => skillGroups.map(() => 0.72));
  const [highlighted, setHighlighted] = useState<string[]>([]);

  function setFader(i: number, v: number) {
    const next = faders.map((f, j) => (j === i ? v : f));
    setFaders(next);
    setHighlighted(v > 0.3 ? skillGroups[i].relatedProjectIds : []);
  }

  return (
    <ViewShell catalogNumber="MR-004" title="Skills">

      <SubLabel>DJ MIXER — DRAG FADERS</SubLabel>

      {/* Channel strips */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, overflowX: 'auto', paddingBottom: 8 }}>
        {skillGroups.map((group, i) => (
          <div
            key={group.id}
            style={{
              flex: '1 1 100px', minWidth: 90,
              background: 'var(--ink-3)',
              border: '1px solid var(--border)',
              padding: '12px 8px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
            }}
          >
            <div style={{ fontSize: '0.55rem', letterSpacing: '0.1em', color: 'var(--lo)', textAlign: 'center' }}>
              {group.label.toUpperCase()}
            </div>

            <div style={{ fontSize: '0.65rem', color: faders[i] > 0.3 ? 'var(--accent)' : 'var(--lo)', fontWeight: 700 }}>
              {Math.round(faders[i] * 100)}
            </div>

            {/* Fader */}
            <div style={{ position: 'relative', height: 110, width: 24 }}>
              <div style={{
                position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                top: 0, bottom: 0, width: 2,
                background: 'var(--ghost)', borderRadius: 1,
              }} />
              <div style={{
                position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                bottom: 0, width: 2,
                height: `${faders[i] * 100}%`,
                background: group.color,
                borderRadius: 1, opacity: 0.7,
                transition: 'height 0.05s',
              }} />
              <div
                style={{
                  position: 'absolute', left: 0, right: 0,
                  top: `${(1 - faders[i]) * (110 - 16)}px`,
                  height: 16, background: 'var(--bone)',
                  borderRadius: 1, cursor: 'ns-resize',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                  transition: 'top 0.05s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
                onPointerDown={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.setPointerCapture(e.pointerId);
                  const startY = e.clientY;
                  const startV = faders[i];
                  const onMove = (ev: PointerEvent) => {
                    const dy = startY - ev.clientY;
                    setFader(i, Math.max(0, Math.min(1, startV + dy / 94)));
                  };
                  const onUp = () => {
                    document.removeEventListener('pointermove', onMove);
                    document.removeEventListener('pointerup', onUp);
                  };
                  document.addEventListener('pointermove', onMove);
                  document.addEventListener('pointerup', onUp);
                }}
                role="slider"
                aria-label={`${group.label} level`}
                aria-valuenow={Math.round(faders[i] * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-orientation="vertical"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp')   setFader(i, Math.min(1, faders[i] + 0.05));
                  if (e.key === 'ArrowDown') setFader(i, Math.max(0, faders[i] - 0.05));
                }}
              >
                {[1, 0, -1].map((offset) => (
                  <div key={offset} style={{
                    position: 'absolute', left: 2, right: 2, height: 1,
                    background: 'rgba(0,0,0,0.3)',
                    top: `calc(50% + ${offset * 3}px)`,
                  }} />
                ))}
              </div>
            </div>

            {/* Skill labels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
              {group.skills.map((s) => (
                <div key={s} style={{
                  fontSize: '0.5rem', textAlign: 'center',
                  color: faders[i] > 0.3 ? group.color : 'var(--ghost)',
                  transition: 'color 0.2s',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Highlighted projects */}
      {highlighted.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 20 }}>
          <SubLabel>RELATED PROJECTS</SubLabel>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {highlighted.map((pid) => (
              <span key={pid} style={{
                fontSize: '0.65rem', padding: '4px 10px',
                border: '1px solid var(--accent)', color: 'var(--accent)', borderRadius: 2,
              }}>
                {pid}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      <Divider />
      <SubLabel>CONCEPTS</SubLabel>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {concepts.map((c) => (
          <span key={c} style={{
            fontSize: '0.65rem', padding: '4px 10px',
            border: '1px solid var(--border)', color: 'var(--lo)', borderRadius: 2,
          }}>
            {c}
          </span>
        ))}
      </div>
    </ViewShell>
  );
}
