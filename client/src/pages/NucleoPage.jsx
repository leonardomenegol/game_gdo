import { useParams, useNavigate } from 'react-router-dom';
import { NUCLEOS, BANCADAS } from '../config/nucleos';
import { useProgress } from '../hooks/useProgress';
import PixelCard from '../components/PixelCard';
import '../styles/animations.css';

export default function NucleoPage({ userId }) {
  const { type = 'nucleo', id } = useParams();
  const navigate = useNavigate();
  const { isVideoComplete } = useProgress(userId);

  const collection = type === 'bancada' ? BANCADAS : NUCLEOS;
  const item = type === 'bancada'
    ? collection.find(b => b.id === id)
    : collection.find(n => n.id === parseInt(id));

  if (!item) return (
    <div style={{ padding: 24, fontFamily: 'var(--font-pixel)', color: 'var(--color-danger)' }}>
      Núcleo não encontrado.
    </div>
  );

  const section = type === 'bancada' ? 'bancada' : 'nucleo';
  const sectionId = type === 'bancada' ? item.id : String(item.id);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        background: item.color,
        padding: '20px 16px',
        display: 'flex', alignItems: 'center', gap: 12,
        boxShadow: '0 4px 0 0 #000',
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#fff' }}
        >
          ←
        </button>
        <span style={{ fontSize: 24 }}>{item.icon}</span>
        <div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#fff', textShadow: '2px 2px 0 #000' }}>
            {type === 'nucleo' ? `NÚCLEO ${item.id}` : 'BANCADA'}
          </div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'rgba(255,255,255,0.85)', marginTop: 4, lineHeight: 1.6 }}>
            {item.title}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {item.videos.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '48px 24px',
            fontFamily: 'var(--font-pixel)', fontSize: '9px', color: 'var(--color-muted)',
            lineHeight: 2,
          }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>🔜</div>
            EM BREVE...<br />
            Vídeos serão adicionados<br />em breve por aqui!
          </div>
        ) : (
          item.videos.map((video, idx) => {
            const done = isVideoComplete(section, sectionId, video.id);
            return (
              <PixelCard
                key={video.id}
                color={done ? 'var(--color-primary)' : item.color}
                onClick={() => navigate(`/video/${type}/${sectionId}/${video.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, background: done ? 'var(--color-primary)' : item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#fff',
                    boxShadow: '2px 2px 0 #000', flexShrink: 0,
                  }}>
                    {done ? '✓' : idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', color: 'var(--color-text)', lineHeight: 1.6 }}>
                      {video.title}
                    </div>
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: done ? 'var(--color-primary)' : 'var(--color-muted)', marginTop: 4 }}>
                      {done ? '✅ CONCLUÍDO' : '▶ ASSISTIR'}
                    </div>
                  </div>
                  <span style={{ fontSize: 16 }}>▶</span>
                </div>
              </PixelCard>
            );
          })
        )}
      </div>
    </div>
  );
}
