const textareaStyle = {
  width: '100%',
  minHeight: 90,
  background: 'var(--color-surface2)',
  border: '4px solid var(--color-border)',
  color: 'var(--color-text)',
  fontFamily: 'var(--font-pixel)',
  fontSize: '9px',
  padding: '10px',
  resize: 'vertical',
  lineHeight: 1.8,
  outline: 'none',
};

const labelStyle = {
  fontFamily: 'var(--font-pixel)',
  fontSize: '8px',
  marginBottom: '8px',
  display: 'block',
};

export default function ReflectionForm({ shouldDo, shouldNot, onChange, disabled }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <label style={{ ...labelStyle, color: 'var(--color-primary)' }}>
          ✅ O QUE APRENDI QUE DEVO FAZER:
        </label>
        <textarea
          style={textareaStyle}
          value={shouldDo}
          onChange={e => onChange('shouldDo', e.target.value)}
          placeholder="Escreva o que você aprendeu que deve fazer..."
          disabled={disabled}
        />
      </div>
      <div>
        <label style={{ ...labelStyle, color: 'var(--color-danger)' }}>
          ❌ O QUE APRENDI QUE NÃO DEVO FAZER:
        </label>
        <textarea
          style={textareaStyle}
          value={shouldNot}
          onChange={e => onChange('shouldNot', e.target.value)}
          placeholder="Escreva o que você aprendeu que não deve fazer..."
          disabled={disabled}
        />
      </div>
    </div>
  );
}
