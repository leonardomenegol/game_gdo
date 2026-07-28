export default function PixelCard({ children, style = {}, className = '', onClick, color }) {
  const borderColor = color || 'var(--color-border)';
  return (
    <div
      className={`fade-in ${className}`}
      onClick={onClick}
      style={{
        background: 'var(--color-surface)',
        padding: '16px',
        boxShadow: `0 -4px 0 0 ${borderColor}, 4px 0 0 0 ${borderColor}, 0 4px 0 0 ${borderColor}, -4px 0 0 0 ${borderColor}`,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'filter 0.15s',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
