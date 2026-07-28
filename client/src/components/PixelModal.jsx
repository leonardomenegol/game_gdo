import PixelButton from './PixelButton';

export default function PixelModal({ isOpen, title, children, onClose, onConfirm, confirmText = 'OK', confirmVariant = 'primary' }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: '16px',
    }}>
      <div style={{
        background: 'var(--color-surface)',
        maxWidth: 400, width: '100%',
        padding: '24px',
        boxShadow: '0 -4px 0 0 var(--color-primary), 4px 0 0 0 var(--color-primary), 0 4px 0 0 var(--color-primary), -4px 0 0 0 var(--color-primary), 0 -8px 0 0 #000, 8px 0 0 0 #000, 0 8px 0 0 #000, -8px 0 0 0 #000',
      }}>
        {title && (
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', marginBottom: '16px', color: 'var(--color-primary)' }}>
            {title}
          </div>
        )}
        <div style={{ marginBottom: '20px', lineHeight: 1.8 }}>
          {children}
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          {onClose && (
            <PixelButton variant="ghost" onClick={onClose} small>FECHAR</PixelButton>
          )}
          {onConfirm && (
            <PixelButton variant={confirmVariant} onClick={onConfirm} small>{confirmText}</PixelButton>
          )}
        </div>
      </div>
    </div>
  );
}
