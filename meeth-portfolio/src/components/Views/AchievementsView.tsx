import { motion } from 'framer-motion';
import { achievements } from '../../data';
import { ViewShell, SubLabel } from './ViewShell';
import { fadeUp } from '../../motion';

export function AchievementsView() {
  return (
    <ViewShell catalogNumber="MR-005" title="Achievements">
      <SubLabel>WALL OF GOLD RECORDS</SubLabel>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'flex-start' }}>
        {achievements.map((ach, idx) => (
          <motion.div
            key={ach.id}
            custom={idx}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -6, rotate: 0 }}
            style={{
              width: 180,
              transform: `rotate(${idx % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
              transition: 'transform 0.2s',
            }}
          >
            {/* Frame */}
            <div style={{
              background: ach.isGold
                ? 'linear-gradient(135deg, #2a1f00 0%, #1a1300 50%, #2a1f00 100%)'
                : 'linear-gradient(135deg, #1a1a1a 0%, #111 50%, #1a1a1a 100%)',
              border: `2px solid ${ach.isGold ? '#8a6a00' : '#444'}`,
              borderRadius: 2,
              padding: 10,
              boxShadow: ach.isGold
                ? '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(212,175,55,0.1)'
                : '0 8px 24px rgba(0,0,0,0.5)',
            }}>
              {/* Inner frame */}
              <div style={{
                border: `1px solid ${ach.isGold ? 'rgba(212,175,55,0.3)' : 'rgba(255,255,255,0.08)'}`,
                padding: 8,
              }}>
                {/* Disc */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <div
                    className={ach.isGold ? 'gold-record' : 'silver-record'}
                    style={{ width: 100, height: 100, position: 'relative' }}
                  >
                    {/* Grooves */}
                    {[0.3,0.45,0.6,0.75,0.88].map((r, i) => (
                      <div key={i} style={{
                        position: 'absolute', borderRadius: '50%',
                        border: '1px solid rgba(0,0,0,0.12)',
                        inset: `${(1 - r) * 50}%`,
                      }} />
                    ))}
                    {/* Center label */}
                    <div style={{
                      position: 'absolute', inset: '30%',
                      borderRadius: '50%',
                      background: ach.isGold ? '#1a1200' : '#1a1a1a',
                      border: `1px solid ${ach.isGold ? 'rgba(212,175,55,0.5)' : 'rgba(255,255,255,0.1)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{
                        fontSize: '0.95rem', fontWeight: 800,
                        color: ach.isGold ? '#f2a900' : '#aaa',
                      }}>
                        {ach.rankShort}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Plaque */}
                <div style={{
                  background: 'rgba(0,0,0,0.4)', padding: '8px 6px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '0.62rem', fontWeight: 700, color: ach.isGold ? '#f2a900' : '#ccc', lineHeight: 1.3 }}>
                    {ach.title}
                  </div>
                  <div style={{ fontSize: '0.52rem', color: 'rgba(233,225,208,0.4)', marginTop: 4 }}>
                    {ach.teams} teams · {ach.year}
                  </div>
                  <div style={{ fontSize: '0.5rem', color: 'rgba(233,225,208,0.3)', marginTop: 2 }}>
                    {ach.detail}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </ViewShell>
  );
}
