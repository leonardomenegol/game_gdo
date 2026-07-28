import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NUCLEOS } from '../config/nucleos';
import { useProgress } from '../hooks/useProgress';
import { useXP } from '../hooks/useXP';
import NucleoNode from '../components/NucleoNode';
import MapPath from '../components/MapPath';
import AnimalAvatar from '../components/AnimalAvatar';
import StreakBadge from '../components/StreakBadge';
import PixelModal from '../components/PixelModal';
import PixelButton from '../components/PixelButton';
import '../styles/map.css';
import '../styles/animations.css';

// Layout positions for 12 nodes in a winding S-curve
const NODE_POSITIONS = [
  { x: 180, y: 40 },
  { x: 290, y: 110 },
  { x: 330, y: 200 },
  { x: 260, y: 290 },
  { x: 150, y: 350 },
  { x: 60,  y: 430 },
  { x: 80,  y: 520 },
  { x: 180, y: 590 },
  { x: 300, y: 650 },
  { x: 320, y: 740 },
  { x: 220, y: 820 },
  { x: 130, y: 900 },
];

const NODE_SIZE = 72;

export default function MapPage({ userId, user, happyAnimal, streak, justUpdated, onReset }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { progress, getNucleoCompletedCount } = useProgress(userId);
  const { xp, level, phase, xpInLevel, xpNeeded, pct } = useXP(progress);

  const [showSettings, setShowSettings] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpPhase, setLevelUpPhase] = useState(null);
  const [avatarLevelUp, setAvatarLevelUp] = useState(false);

  const prevPhaseRef = useRef(null);

  // Detect phase-up (evolution)
  useEffect(() => {
    if (prevPhaseRef.current !== null && phase?.name !== prevPhaseRef.current) {
      setLevelUpPhase(phase);
      setShowLevelUp(true);
      setAvatarLevelUp(true);
      setTimeout(() => setAvatarLevelUp(false), 1000);
    }
    prevPhaseRef.current = phase?.name ?? null;
  }, [phase?.name]);

  const tab = location.pathname === '/atividades' ? 'atividades'
    : location.pathname === '/bancadas' ? 'bancadas'
    : 'mapa';

  function getNucleoStatus(nucleo, index) {
    const completed = getNucleoCompletedCount('nucleo', String(nucleo.id));
    const total = nucleo.videos.length;
    if (index === 0) return total > 0 && completed >= total ? 'done' : 'available';
    const prev = NUCLEOS[index - 1];
    const prevCompleted = getNucleoCompletedCount('nucleo', String(prev.id));
    if (prevCompleted === 0) return 'locked';
    if (total > 0 && completed >= total) return 'done';
    return 'available';
  }

  const mapHeight = NODE_POSITIONS[NODE_POSITIONS.length - 1].y + NODE_SIZE + 40;
  const mapWidth = 420;

  const nodeData = NUCLEOS.map((n, i) => {
    const pos = NODE_POSITIONS[i];
    const status = getNucleoStatus(n, i);
    return {
      ...n,
      status,
      done: status === 'done',
      locked: status === 'locked',
      center: { x: pos.x + NODE_SIZE / 2, y: pos.y + NODE_SIZE / 2 },
    };
  });

  const streakCount = streak?.current_streak ?? 0;

  const phaseColor = phase?.name === 'Lendário' ? '#ffd900'
    : phase?.name === 'Campeão' ? '#e67e22'
    : phase?.name === 'Adulto' ? '#58cc02'
    : phase?.name === 'Jovem' ? '#4a90d9'
    : 'var(--color-muted)';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingBottom: 70 }}>
      {/* Header */}
      <div style={{
        position: 'relative', zIndex: 50,
        background: 'var(--color-surface)',
        padding: '12px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 4px 0 0 var(--color-border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <AnimalAvatar
            animal={user?.animal}
            size={44}
            happy={happyAnimal}
            celebrate={happyAnimal}
            levelUp={avatarLevelUp}
            streakCount={streakCount}
            phase={phase}
            level={level}
            xpInLevel={xpInLevel}
            xpNeeded={xpNeeded}
            xpPct={pct}
            showXP
          />
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)' }}>
              {user?.name || '...'}
            </div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '6px', color: phaseColor, marginTop: 2 }}>
              {phase?.name} · Nv.{level}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <StreakBadge streak={streak} flash={justUpdated} />
          <button
            onClick={() => setShowSettings(true)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 20, color: 'var(--color-muted)', padding: '4px',
              lineHeight: 1,
            }}
            title="Configurações"
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Settings Modal */}
      <PixelModal isOpen={showSettings} title="⚙️ CONFIGURAÇÕES" onClose={() => setShowSettings(false)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', lineHeight: 1.8 }}>
            Usuário: <span style={{ color: 'var(--color-text)' }}>{user?.name}</span><br />
            Animal: <span style={{ color: 'var(--color-text)' }}>{user?.animal}</span><br />
            Ofensiva: <span style={{ color: 'var(--color-secondary)' }}>🔥 {streakCount}</span><br />
            XP Total: <span style={{ color: phaseColor }}>⭐ {xp} XP</span>
          </div>
          <PixelButton
            variant="danger"
            small
            onClick={() => { setShowSettings(false); setShowConfirmReset(true); }}
            style={{ width: '100%', marginTop: 8 }}
          >
            🗑️ RESETAR PERFIL
          </PixelButton>
        </div>
      </PixelModal>

      {/* Confirm Reset Modal */}
      <PixelModal
        isOpen={showConfirmReset}
        title="⚠️ TEM CERTEZA?"
        onClose={() => setShowConfirmReset(false)}
        onConfirm={async () => {
          setResetting(true);
          await onReset();
          setResetting(false);
          setShowConfirmReset(false);
        }}
        confirmText={resetting ? 'RESETANDO...' : 'SIM, RESETAR'}
        confirmVariant="danger"
      >
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-text)', lineHeight: 2 }}>
          Isso vai apagar <span style={{ color: 'var(--color-danger)' }}>todo seu progresso</span>,
          ofensiva e reflexões.<br /><br />
          Você voltará à tela inicial para escolher um novo perfil.<br /><br />
          <span style={{ color: 'var(--color-muted)' }}>Esta ação não pode ser desfeita.</span>
        </div>
      </PixelModal>

      {/* Level-up Modal */}
      <PixelModal
        isOpen={showLevelUp}
        title="🌟 LEVEL UP!"
        onConfirm={() => setShowLevelUp(false)}
        confirmText="INCRÍVEL! →"
      >
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <AnimalAvatar
            animal={user?.animal}
            size={72}
            streakCount={streakCount}
            levelUp
          />
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-secondary)', lineHeight: 2 }}>
            Seu animal evoluiu para<br />
            <span style={{ fontSize: '11px', color: phaseColor }}>
              {levelUpPhase?.name ?? phase?.name}!
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', lineHeight: 2 }}>
            Nível {level} · {xp} XP total
          </div>
        </div>
      </PixelModal>

      {/* Logo fixo na lateral esquerda */}
      <img src="/logo-transparent.png" alt="GDO" className="map-logo-side" />

      {/* Map */}
      <div style={{ overflowX: 'auto' }}>
        <div style={{ position: 'relative', width: mapWidth, minHeight: mapHeight, margin: '0 auto' }}>
          <MapPath nodes={nodeData} />
          {NUCLEOS.map((nucleo, i) => {
            const pos = NODE_POSITIONS[i];
            const status = nodeData[i].status;
            const completed = getNucleoCompletedCount('nucleo', String(nucleo.id));
            return (
              <div
                key={nucleo.id}
                style={{ position: 'absolute', left: pos.x, top: pos.y }}
              >
                <NucleoNode
                  nucleo={nucleo}
                  status={status}
                  completedCount={completed}
                  totalVideos={nucleo.videos.length}
                  onClick={() => navigate(`/nucleo/${nucleo.id}`)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Tab bar */}
      <div className="tab-bar">
        <button className={`tab-bar__item ${tab === 'mapa' ? 'tab-bar__item--active' : ''}`} onClick={() => navigate('/')}>
          <span className="tab-bar__icon">🗺️</span>MAPA
        </button>
        <button className={`tab-bar__item ${tab === 'atividades' ? 'tab-bar__item--active' : ''}`} onClick={() => navigate('/atividades')}>
          <span className="tab-bar__icon">⚡</span>ATIVIDADES
        </button>
        <button className={`tab-bar__item ${tab === 'bancadas' ? 'tab-bar__item--active' : ''}`} onClick={() => navigate('/bancadas')}>
          <span className="tab-bar__icon">🎭</span>BANCADAS
        </button>
      </div>
    </div>
  );
}
