import { useNavigate } from 'react-router-dom';
import { BANCADAS } from '../config/nucleos';
import { useProgress } from '../hooks/useProgress';
import PixelCard from '../components/PixelCard';
import '../styles/map.css';

export default function BancadasPage({ userId }) {
  const navigate = useNavigate();
  const { getNucleoCompletedCount } = useProgress(userId);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingBottom: 70 }}>
      {/* Header */}
      <div style={{
        background: 'var(--color-surface)', padding: '16px',
        display: 'flex', alignItems: 'center', gap: 12,
        boxShadow: '0 4px 0 0 var(--color-border)',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--color-text)' }}>←</button>
        <div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: 'var(--color-secondary)' }}>🎭 BANCADAS</div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', marginTop: 4 }}>Formação por posição de debate</div>
        </div>
      </div>

      <div style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', lineHeight: 2 }}>
          Formação específica para cada bancada. Os vídeos aqui contam para sua ofensiva!
        </div>

        {BANCADAS.map(bancada => {
          const completed = getNucleoCompletedCount('bancada', bancada.id);
          const total = bancada.videos.length;
          return (
            <PixelCard
              key={bancada.id}
              color={bancada.color}
              onClick={() => navigate(`/nucleo/bancada/${bancada.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 48, height: 48, background: bancada.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, flexShrink: 0,
                  boxShadow: '3px 3px 0 #000',
                }}>
                  {bancada.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--color-text)', lineHeight: 1.6 }}>
                    {bancada.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', marginTop: 6 }}>
                    {total === 0 ? 'Em breve...' : `${completed}/${total} vídeos`}
                  </div>
                </div>
                <span style={{ fontSize: 16, color: 'var(--color-muted)' }}>▶</span>
              </div>
            </PixelCard>
          );
        })}
      </div>

      {/* Tab bar */}
      <div className="tab-bar">
        <button className="tab-bar__item" onClick={() => navigate('/')}>
          <span className="tab-bar__icon">🗺️</span>MAPA
        </button>
        <button className="tab-bar__item" onClick={() => navigate('/atividades')}>
          <span className="tab-bar__icon">⚡</span>ATIVIDADES
        </button>
        <button className="tab-bar__item tab-bar__item--active">
          <span className="tab-bar__icon">🎭</span>BANCADAS
        </button>
      </div>
    </div>
  );
}
