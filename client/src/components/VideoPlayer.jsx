export default function VideoPlayer({ embedUrl }) {
  if (!embedUrl) return (
    <div style={{
      width: '100%', paddingTop: '56.25%', position: 'relative',
      background: 'var(--color-surface2)',
      boxShadow: '0 -4px 0 0 var(--color-border), 4px 0 0 0 var(--color-border), 0 4px 0 0 var(--color-border), -4px 0 0 0 var(--color-border)',
    }}>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontFamily: 'var(--font-pixel)', fontSize: '9px',
        color: 'var(--color-muted)', textAlign: 'center', padding: 16,
      }}>
        🎬 Vídeo não disponível
      </div>
    </div>
  );

  return (
    <div style={{ width: '100%', paddingTop: '56.25%', position: 'relative' }}>
      <iframe
        src={embedUrl}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="video"
      />
    </div>
  );
}
