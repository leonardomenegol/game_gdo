import { useState } from 'react';
import '../styles/animations.css';

export default function PixelButton({ children, onClick, variant = 'primary', disabled, small, className = '' }) {
  const [pressed, setPressed] = useState(false);

  const colors = {
    primary: { bg: 'var(--color-primary)', shadow: 'var(--color-primary-dark)', text: '#000' },
    secondary: { bg: 'var(--color-secondary)', shadow: '#b8a000', text: '#000' },
    danger: { bg: 'var(--color-danger)', shadow: '#b00000', text: '#fff' },
    ghost: { bg: 'transparent', shadow: 'transparent', text: 'var(--color-text)' },
    accent: { bg: 'var(--color-accent)', shadow: '#8a3db5', text: '#000' },
  };

  const c = colors[variant] || colors.primary;
  const pad = small ? '8px 12px' : '14px 20px';
  const fs = small ? '8px' : '10px';

  const style = {
    fontFamily: 'var(--font-pixel)',
    fontSize: fs,
    padding: pad,
    background: disabled ? 'var(--color-locked)' : c.bg,
    color: disabled ? 'var(--color-muted)' : c.text,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    boxShadow: disabled ? 'none' : `0 6px 0 0 ${c.shadow}, 0 6px 0 1px #000`,
    transform: pressed ? 'translateY(4px)' : 'translateY(0)',
    transition: 'transform 0.08s, box-shadow 0.08s',
    imageRendering: 'pixelated',
    letterSpacing: '1px',
    userSelect: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  };

  if (pressed) {
    style.boxShadow = disabled ? 'none' : `0 2px 0 0 ${c.shadow}, 0 2px 0 1px #000`;
  }

  function handleMouseDown() {
    if (!disabled) setPressed(true);
  }
  function handleMouseUp() {
    setPressed(false);
  }

  return (
    <button
      style={style}
      className={className}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
