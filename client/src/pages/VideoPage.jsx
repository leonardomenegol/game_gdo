import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { NUCLEOS, BANCADAS, getYouTubeEmbedUrl } from '../config/nucleos';
import { api } from '../api/client';
import VideoPlayer from '../components/VideoPlayer';
import ReflectionForm from '../components/ReflectionForm';
import PixelButton from '../components/PixelButton';
import PixelModal from '../components/PixelModal';
import '../styles/animations.css';

export default function VideoPage({ userId, onComplete }) {
  const { type, sectionId, videoId } = useParams();
  const navigate = useNavigate();

  const [shouldDo, setShouldDo] = useState('');
  const [shouldNot, setShouldNot] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [alreadyDone, setAlreadyDone] = useState(false);

  const collection = type === 'bancada' ? BANCADAS : NUCLEOS;
  const item = type === 'bancada'
    ? collection.find(b => b.id === sectionId)
    : collection.find(n => String(n.id) === sectionId);
  const video = item?.videos.find(v => v.id === videoId);
  const section = type === 'bancada' ? 'bancada' : 'nucleo';

  useEffect(() => {
    if (!userId || !section || !sectionId || !videoId) return;
    api.getReflection(userId, section, sectionId, videoId).then(r => {
      if (r) {
        setShouldDo(r.should_do);
        setShouldNot(r.should_not);
        setAlreadyDone(true);
        setDone(true);
      }
    }).catch(() => {});
  }, [userId, section, sectionId, videoId]);

  if (!item || !video) return (
    <div style={{ padding: 24, fontFamily: 'var(--font-pixel)', color: 'var(--color-danger)' }}>
      Vídeo não encontrado.
    </div>
  );

  const embedUrl = getYouTubeEmbedUrl(video.url);

  async function handleComplete() {
    if (!shouldDo.trim() && !shouldNot.trim()) return;
    setSaving(true);
    try {
      await api.saveReflection(userId, section, sectionId, videoId, shouldDo, shouldNot);
      await api.markComplete(userId, section, sectionId, videoId);
      const streakResult = await api.recordActivity(userId);
      setDone(true);
      setShowSuccess(true);
      onComplete(streakResult?.changed);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }

  function handleChange(field, val) {
    if (field === 'shouldDo') setShouldDo(val);
    else setShouldNot(val);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        background: item.color, padding: '16px',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 4px 0 0 #000',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#fff' }}>
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'rgba(255,255,255,0.8)' }}>
            {item.title}
          </div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', color: '#fff', marginTop: 4, lineHeight: 1.5 }}>
            {video.title}
          </div>
        </div>
        {done && <span style={{ fontSize: 20 }}>✅</span>}
      </div>

      {/* Video */}
      <VideoPlayer embedUrl={embedUrl} />

      {/* Reflection */}
      <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', color: 'var(--color-accent)', lineHeight: 1.8 }}>
          📝 REFLEXÃO DO VÍDEO
        </div>
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', lineHeight: 1.8 }}>
          Escreva pelo menos um campo para completar o vídeo e ganhar sua ofensiva:
        </div>

        <ReflectionForm
          shouldDo={shouldDo}
          shouldNot={shouldNot}
          onChange={handleChange}
          disabled={alreadyDone}
        />

        {!alreadyDone && (
          <PixelButton
            onClick={handleComplete}
            disabled={saving || (!shouldDo.trim() && !shouldNot.trim())}
            style={{ width: '100%', marginTop: 8 }}
          >
            {saving ? 'SALVANDO...' : '✅ COMPLETAR E GANHAR OFENSIVA'}
          </PixelButton>
        )}

        {alreadyDone && (
          <div style={{
            background: 'var(--color-surface)',
            padding: '14px',
            boxShadow: '0 -4px 0 0 var(--color-primary), 4px 0 0 0 var(--color-primary), 0 4px 0 0 var(--color-primary), -4px 0 0 0 var(--color-primary)',
            fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-primary)',
            textAlign: 'center',
          }}>
            ✅ VÍDEO JÁ CONCLUÍDO!
          </div>
        )}
      </div>

      {/* Success Modal */}
      <PixelModal
        isOpen={showSuccess}
        title="🎉 INCRÍVEL!"
        onClose={() => { setShowSuccess(false); navigate(-1); }}
        onConfirm={() => { setShowSuccess(false); navigate(-1); }}
        confirmText="CONTINUAR →"
      >
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', lineHeight: 2, color: 'var(--color-text)' }}>
          Você completou o vídeo e<br />
          sua reflexão foi salva! 🔥<br /><br />
          <span style={{ color: 'var(--color-secondary)' }}>Sua ofensiva foi atualizada!</span>
        </div>
      </PixelModal>
    </div>
  );
}
