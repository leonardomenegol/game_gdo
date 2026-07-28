import '../styles/map.css';

export default function NucleoNode({ nucleo, status, completedCount, totalVideos, onClick }) {
  const isLocked = status === 'locked';
  const isDone = status === 'done';
  const isAvailable = status === 'available';

  const cls = [
    'nucleo-node',
    isLocked ? 'nucleo-node--locked' : '',
    isDone ? 'nucleo-node--done' : '',
    isAvailable ? 'nucleo-node--available' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="nucleo-node-wrapper" onClick={!isLocked ? onClick : undefined}>
      <div
        className={cls}
        style={{ background: isLocked ? undefined : nucleo.color }}
      >
        {isLocked ? (
          <span className="nucleo-node__lock">🔒</span>
        ) : (
          <>
            <span className="nucleo-node__icon">{nucleo.icon}</span>
            <span className="nucleo-node__number">#{nucleo.id}</span>
          </>
        )}
        {isDone && <div className="nucleo-node__check">✓</div>}
      </div>
      <div className="nucleo-node__label">
        {nucleo.title}
        {!isLocked && totalVideos > 0 && (
          <div style={{ marginTop: 4, fontSize: 6, color: 'var(--color-muted)' }}>
            {completedCount}/{totalVideos} ✓
          </div>
        )}
        {!isLocked && totalVideos === 0 && (
          <div style={{ marginTop: 4, fontSize: 6, color: 'var(--color-muted)' }}>Em breve...</div>
        )}
      </div>
    </div>
  );
}
