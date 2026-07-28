import { useEffect, useRef } from 'react';
import '../styles/animations.css';

export default function StreakBadge({ streak, flash }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !flash) return;
    ref.current.classList.remove('streak-flash');
    void ref.current.offsetWidth;
    ref.current.classList.add('streak-flash');
  }, [flash]);

  const current = streak?.current_streak ?? 0;

  return (
    <div ref={ref} style={{
      display: 'flex', alignItems: 'center', gap: '6px',
      fontFamily: 'var(--font-pixel)', fontSize: '11px',
      color: current > 0 ? 'var(--color-secondary)' : 'var(--color-muted)',
    }}>
      <span style={{ fontSize: '18px' }}>{current > 0 ? '🔥' : '❄️'}</span>
      <span>{current}</span>
    </div>
  );
}
