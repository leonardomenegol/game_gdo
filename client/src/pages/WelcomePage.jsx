import { useState } from 'react';
import PixelButton from '../components/PixelButton';
import '../styles/pixel-theme.css';
import '../styles/animations.css';

const ANIMALS = [
  { id: 'dragão', label: 'Dragão', emoji: '🐉', desc: 'Feroz e sábio' },
  { id: 'leão', label: 'Leão', emoji: '🦁', desc: 'Corajoso e nobre' },
  { id: 'lobo', label: 'Lobo', emoji: '🐺', desc: 'Astuto e leal' },
  { id: 'águia', label: 'Águia', emoji: '🦅', desc: 'Perspicaz e livre' },
];

const PIG_ANIMAL = { id: 'pig', label: 'Pig', emoji: '🐷', desc: '...' };

export default function WelcomePage({ onStart }) {
  const [step, setStep] = useState('name');
  const [name, setName] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const isPig = name.trim().toLowerCase() === 'pig';
  const visibleAnimals = isPig ? [...ANIMALS, PIG_ANIMAL] : ANIMALS;

  async function handleStart() {
    if (!selected || !name.trim()) return;
    setLoading(true);
    try {
      await onStart(name.trim(), selected);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
    }}>
      {/* Logo */}
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <img
          src="/logo-transparent.png"
          alt="GDO Logo"
          style={{ width: 140, height: 140, imageRendering: 'pixelated', marginBottom: 12 }}
        />
        <div style={{
          fontFamily: 'var(--font-pixel)', fontSize: '8px',
          color: 'var(--color-muted)', marginTop: '4px',
        }}>
          Programa de Treinamento
        </div>
      </div>

      {step === 'name' && (
        <div className="fade-in" style={{ width: '100%', maxWidth: 380 }}>
          <div style={{
            background: 'var(--color-surface)',
            padding: '24px',
            boxShadow: '0 -4px 0 0 var(--color-primary), 4px 0 0 0 var(--color-primary), 0 4px 0 0 var(--color-primary), -4px 0 0 0 var(--color-primary)',
          }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', marginBottom: '16px', color: 'var(--color-text)' }}>
              QUAL É O SEU NOME?
            </div>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && name.trim() && setStep('animal')}
              placeholder="Digite seu nome..."
              maxLength={30}
              style={{
                width: '100%',
                background: 'var(--color-surface2)',
                border: '4px solid var(--color-border)',
                color: 'var(--color-text)',
                fontFamily: 'var(--font-pixel)',
                fontSize: '10px',
                padding: '12px',
                outline: 'none',
                marginBottom: '20px',
              }}
            />
            <PixelButton
              onClick={() => setStep('animal')}
              disabled={!name.trim()}
              style={{ width: '100%' }}
            >
              CONTINUAR →
            </PixelButton>
          </div>
        </div>
      )}

      {step === 'animal' && (
        <div className="slide-in-right" style={{ width: '100%', maxWidth: 440 }}>
          <div style={{
            background: 'var(--color-surface)',
            padding: '24px',
            boxShadow: '0 -4px 0 0 var(--color-accent), 4px 0 0 0 var(--color-accent), 0 4px 0 0 var(--color-accent), -4px 0 0 0 var(--color-accent)',
          }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', marginBottom: '6px', color: 'var(--color-text)' }}>
              OLÁ, {name.toUpperCase()}!
            </div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', marginBottom: '20px', lineHeight: 1.8 }}>
              Escolha seu companheiro de jornada:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              {visibleAnimals.map(a => (
                <button
                  key={a.id}
                  onClick={() => setSelected(a.id)}
                  style={{
                    background: selected === a.id ? a.id === 'dragão' ? '#1a3a1a' : 'var(--color-surface2)' : 'var(--color-surface2)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '12px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: selected === a.id
                      ? '0 -4px 0 0 var(--color-primary), 4px 0 0 0 var(--color-primary), 0 4px 0 0 var(--color-primary), -4px 0 0 0 var(--color-primary)'
                      : '0 -4px 0 0 var(--color-border), 4px 0 0 0 var(--color-border), 0 4px 0 0 var(--color-border), -4px 0 0 0 var(--color-border)',
                    transition: 'box-shadow 0.15s',
                  }}
                >
                  <img
                    src={`/animals/${encodeURIComponent(a.id)}.jpg`}
                    alt={a.label}
                    style={{ width: 64, height: 64, objectFit: 'cover', imageRendering: 'pixelated', boxShadow: '2px 2px 0 #000' }}
                  />
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', color: 'var(--color-text)' }}>{a.label}</div>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)' }}>{a.desc}</div>
                </button>
              ))}
            </div>

            <PixelButton
              onClick={handleStart}
              disabled={!selected || loading}
              style={{ width: '100%' }}
            >
              {loading ? 'CARREGANDO...' : 'COMEÇAR AVENTURA! ⚔️'}
            </PixelButton>
          </div>
        </div>
      )}
    </div>
  );
}
