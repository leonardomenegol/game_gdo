import { useEffect, useRef } from 'react';
import '../styles/animations.css';

const ANIMAL_LABELS = {
  'dragão': 'Dragão',
  'leão': 'Leão',
  'lobo': 'Lobo',
  'águia': 'Águia',
};

export default function AnimalAvatar({ animal, happy, size = 80, showName = false, idle = false }) {
  const imgRef = useRef(null);

  useEffect(() => {
    if (!imgRef.current) return;
    if (happy) {
      imgRef.current.classList.remove('avatar--idle', 'avatar--happy');
      void imgRef.current.offsetWidth;
      imgRef.current.classList.add('avatar--happy');
    } else if (idle) {
      imgRef.current.classList.remove('avatar--happy');
      imgRef.current.classList.add('avatar--idle');
    } else {
      imgRef.current.classList.remove('avatar--happy', 'avatar--idle');
    }
  }, [happy, idle]);

  if (!animal) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
      <img
        ref={imgRef}
        src={`/animals/${encodeURIComponent(animal)}.jpg`}
        alt={ANIMAL_LABELS[animal] || animal}
        style={{
          width: size,
          height: size,
          objectFit: 'cover',
          imageRendering: 'pixelated',
          boxShadow: '4px 4px 0 0 #000',
        }}
        className={idle ? 'avatar--idle' : ''}
      />
      {showName && (
        <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-text)' }}>
          {ANIMAL_LABELS[animal]}
        </span>
      )}
    </div>
  );
}
