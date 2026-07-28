import { useEffect, useRef, useState } from 'react';
import '../styles/animations.css';

const ANIMAL_LABELS = {
  'dragão': 'Dragão',
  'leão': 'Leão',
  'lobo': 'Lobo',
  'águia': 'Águia',
  'pig': 'Pig',
};

export default function AnimalAvatar({
  animal,
  happy,
  size = 80,
  showName = false,
  idle = false,
  streakCount = 1,
  celebrate = false,
  levelUp = false,
  phase = null,
  level = 1,
  xpInLevel = 0,
  xpNeeded = 10,
  xpPct = 0,
  showXP = false,
}) {
  const [animClass, setAnimClass] = useState('');

  const idleClass = streakCount === 0 ? 'avatar--sleep'
    : streakCount >= 7 ? 'avatar--legendary'
    : streakCount >= 3 ? 'avatar--happy-idle'
    : 'avatar--idle';

  useEffect(() => {
    if (levelUp) {
      setAnimClass('avatar--levelup');
      const t = setTimeout(() => setAnimClass(idleClass), 1000);
      return () => clearTimeout(t);
    }
  }, [levelUp]);

  useEffect(() => {
    if (celebrate || happy) {
      setAnimClass('avatar--celebrate');
      const t = setTimeout(() => setAnimClass(idleClass), 900);
      return () => clearTimeout(t);
    }
  }, [celebrate, happy]);

  useEffect(() => {
    setAnimClass(prev => {
      if (prev === 'avatar--celebrate' || prev === 'avatar--levelup') return prev;
      return idleClass;
    });
  }, [idleClass]);

  if (!animal) return null;

  const phaseColor = phase?.name === 'Lendário' ? '#ffd900'
    : phase?.name === 'Campeão' ? '#e67e22'
    : phase?.name === 'Adulto' ? '#58cc02'
    : phase?.name === 'Jovem' ? '#4a90d9'
    : 'var(--color-muted)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <img
        src={`/animals/${encodeURIComponent(animal)}.jpg`}
        alt={ANIMAL_LABELS[animal] || animal}
        className={animClass}
        style={{
          width: size,
          height: size,
          objectFit: 'cover',
          imageRendering: 'pixelated',
          boxShadow: streakCount >= 7
            ? '4px 4px 0 0 #000, 0 0 12px #ffd900'
            : '4px 4px 0 0 #000',
        }}
      />

      {showName && (
        <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-text)' }}>
          {ANIMAL_LABELS[animal]}
        </span>
      )}

      {showXP && phase && (
        <div style={{ width: size + 16, marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '6px', color: phaseColor }}>
              {phase.name}
            </span>
            <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '6px', color: 'var(--color-muted)' }}>
              Nv.{level}
            </span>
          </div>
          <div style={{
            width: '100%', height: 8,
            background: 'var(--color-surface2)',
            boxShadow: '0 -2px 0 0 var(--color-border), 2px 0 0 0 var(--color-border), 0 2px 0 0 var(--color-border), -2px 0 0 0 var(--color-border)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div
              className="xp-bar-fill"
              key={xpPct}
              style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: `${xpPct}%`,
                background: phaseColor,
              }}
            />
          </div>
          <div style={{
            fontFamily: 'var(--font-pixel)', fontSize: '5px',
            color: 'var(--color-muted)', textAlign: 'center', marginTop: 2,
          }}>
            {xpInLevel}/{xpNeeded} XP
          </div>
        </div>
      )}
    </div>
  );
}
