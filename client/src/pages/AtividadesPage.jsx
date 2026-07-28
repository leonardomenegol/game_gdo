import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import PixelButton from '../components/PixelButton';
import PixelCard from '../components/PixelCard';
import PixelModal from '../components/PixelModal';
import '../styles/animations.css';
import '../styles/map.css';

const MOTIONS = [
  "Esta casa acredita que a inteligência artificial deve ser regulada pelo governo.",
  "Esta casa apoiaria a legalização das drogas recreativas.",
  "Esta casa acredita que o trabalho remoto é superior ao presencial.",
  "Esta casa aboliria o sistema de cotas nas universidades públicas.",
  "Esta casa acredita que o uso de redes sociais por menores deve ser proibido.",
  "Esta casa apoiaria a implementação da renda básica universal.",
  "Esta casa acredita que os países desenvolvidos têm maior responsabilidade pela crise climática.",
  "Esta casa proibiria o uso de celulares em escolas públicas.",
  "Esta casa acredita que o veganismo deve ser incentivado pelo estado.",
  "Esta casa apoiaria a redução da maioridade penal.",
  "Esta casa acredita que a meritocracia é um mito prejudicial.",
  "Esta casa proibiria a publicidade direcionada a crianças.",
  "Esta casa acredita que democracia representativa está em crise.",
  "Esta casa apoiaria um imposto global sobre grandes fortunas.",
  "Esta casa acredita que os esportes eletrônicos devem ser reconhecidos como esporte olímpico.",
];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function AtividadesPage({ userId, onComplete }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('construcao');

  // Construção de caso state
  const [motion, setMotion] = useState(null);
  const [timerPhase, setTimerPhase] = useState(null); // null | 'sideA' | 'sideB' | 'done'
  const [timeLeft, setTimeLeft] = useState(900); // 15 min
  const [notes, setNotes] = useState('');
  const [showConstrucaoSuccess, setShowConstrucaoSuccess] = useState(false);
  const timerRef = useRef(null);

  // Leitura state
  const [motionText, setMotionText] = useState('');
  const [leituraFields, setLeituraFields] = useState({
    argsProp: '', argsOpp: '', clashs: '', strong: '', explain: '', refute: '',
  });
  const [showLeituraSuccess, setShowLeituraSuccess] = useState(false);

  useEffect(() => {
    if (timerPhase === 'sideA' || timerPhase === 'sideB') {
      setTimeLeft(900);
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            if (timerPhase === 'sideA') setTimerPhase('sideB');
            else setTimerPhase('done');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerPhase]);

  function pickMotion() {
    const idx = Math.floor(Math.random() * MOTIONS.length);
    setMotion(MOTIONS[idx]);
    setTimerPhase(null);
    setNotes('');
  }

  function startTimer() {
    setTimerPhase('sideA');
  }

  async function completeConstrucao() {
    await api.markComplete(userId, 'atividade', 'construcao', `construcao-${Date.now()}`);
    await api.recordActivity(userId);
    onComplete(true);
    setShowConstrucaoSuccess(true);
  }

  async function completeLeitura() {
    await api.markComplete(userId, 'atividade', 'leitura', `leitura-${Date.now()}`);
    await api.recordActivity(userId);
    onComplete(true);
    setShowLeituraSuccess(true);
  }

  const leituraFilled = motionText.trim() && Object.values(leituraFields).some(v => v.trim());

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
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: 'var(--color-accent)' }}>⚡ ATIVIDADES</div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', marginTop: 4 }}>Conta para a ofensiva!</div>
        </div>
      </div>

      {/* Subtabs */}
      <div style={{ display: 'flex', background: 'var(--color-surface2)', borderBottom: '4px solid var(--color-border)' }}>
        {['construcao', 'leitura'].map(t => (
          <button key={t}
            onClick={() => setActiveTab(t)}
            style={{
              flex: 1, padding: '12px 4px',
              fontFamily: 'var(--font-pixel)', fontSize: '7px',
              background: 'none', border: 'none',
              borderBottom: activeTab === t ? '4px solid var(--color-accent)' : '4px solid transparent',
              color: activeTab === t ? 'var(--color-accent)' : 'var(--color-muted)',
              cursor: 'pointer',
            }}>
            {t === 'construcao' ? '🏗️ CONSTRUÇÃO' : '🔍 LEITURA'}
          </button>
        ))}
      </div>

      <div style={{ padding: '20px 16px' }}>
        {activeTab === 'construcao' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--color-secondary)', lineHeight: 1.8 }}>
              🏗️ CONSTRUÇÃO DE CASO
            </div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', lineHeight: 2 }}>
              Pegue uma moção aleatória, coloque 15 minutos no cronômetro e pense casos para um lado. Depois mais 15 minutos para o outro lado.
            </div>

            <PixelButton onClick={pickMotion} variant="accent" style={{ width: '100%' }}>
              🎲 SORTEAR MOÇÃO
            </PixelButton>

            {motion && (
              <div style={{
                background: 'var(--color-surface)',
                padding: '16px',
                boxShadow: '0 -4px 0 0 var(--color-accent), 4px 0 0 0 var(--color-accent), 0 4px 0 0 var(--color-accent), -4px 0 0 0 var(--color-accent)',
              }}>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', marginBottom: 8 }}>MOÇÃO SORTEADA:</div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', color: 'var(--color-text)', lineHeight: 2 }}>
                  {motion}
                </div>
              </div>
            )}

            {motion && !timerPhase && (
              <PixelButton onClick={startTimer} style={{ width: '100%' }}>
                ▶ INICIAR TIMER — LADO A
              </PixelButton>
            )}

            {(timerPhase === 'sideA' || timerPhase === 'sideB') && (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', marginBottom: 8 }}>
                  {timerPhase === 'sideA' ? '⚔️ PREPARANDO LADO A (PROPOSIÇÃO)' : '🛡️ PREPARANDO LADO B (OPOSIÇÃO)'}
                </div>
                <div className={timeLeft < 60 ? 'timer-urgent' : ''} style={{
                  fontFamily: 'var(--font-pixel)', fontSize: '32px',
                  color: timeLeft < 60 ? 'var(--color-danger)' : 'var(--color-secondary)',
                  textShadow: '3px 3px 0 #000',
                }}>
                  {formatTime(timeLeft)}
                </div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', marginTop: 8 }}>
                  {timerPhase === 'sideA' ? 'LADO A em andamento...' : 'LADO B em andamento...'}
                </div>
              </div>
            )}

            {timerPhase === 'done' && (
              <>
                <div style={{
                  background: 'var(--color-surface)', padding: '16px',
                  boxShadow: '0 -4px 0 0 var(--color-primary), 4px 0 0 0 var(--color-primary), 0 4px 0 0 var(--color-primary), -4px 0 0 0 var(--color-primary)',
                }}>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-primary)', marginBottom: 8 }}>
                    ✅ TEMPO ENCERRADO! Anotações (opcional):
                  </div>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Seus casos, ideias, argumentos..."
                    style={{
                      width: '100%', minHeight: 80,
                      background: 'var(--color-surface2)', border: '4px solid var(--color-border)',
                      color: 'var(--color-text)', fontFamily: 'var(--font-pixel)', fontSize: '8px',
                      padding: '10px', resize: 'vertical', outline: 'none', lineHeight: 1.8,
                    }}
                  />
                </div>
                <PixelButton onClick={completeConstrucao} style={{ width: '100%' }} variant="primary">
                  🔥 CONCLUIR E GANHAR OFENSIVA
                </PixelButton>
              </>
            )}
          </div>
        )}

        {activeTab === 'leitura' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--color-secondary)', lineHeight: 1.8 }}>
              🔍 LEITURA DE MOÇÃO
            </div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-muted)', lineHeight: 2 }}>
              Destrinchem a moção ao máximo: argumentos, clashs, casos fortes/fracos, como explicar e refutar.
            </div>

            {[
              { key: 'motionText', label: '📌 MOÇÃO ANALISADA:', placeholder: 'Escreva a moção aqui...', isMain: true },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color: 'var(--color-accent)', display: 'block', marginBottom: 8 }}>{label}</label>
                <textarea value={motionText} onChange={e => setMotionText(e.target.value)} placeholder={placeholder}
                  style={{ width: '100%', minHeight: 60, background: 'var(--color-surface2)', border: '4px solid var(--color-accent)', color: 'var(--color-text)', fontFamily: 'var(--font-pixel)', fontSize: '8px', padding: '10px', resize: 'vertical', outline: 'none', lineHeight: 1.8 }} />
              </div>
            ))}

            {[
              { key: 'argsProp', label: '⚔️ ARGUMENTOS DA PROPOSIÇÃO:', color: 'var(--color-primary)' },
              { key: 'argsOpp', label: '🛡️ ARGUMENTOS DA OPOSIÇÃO:', color: 'var(--color-danger)' },
              { key: 'clashs', label: '💥 CLASHS DIRETOS:', color: 'var(--color-secondary)' },
              { key: 'strong', label: '💪 CASO MAIS FORTE / MAIS FRACO:', color: 'var(--color-accent)' },
              { key: 'explain', label: '💬 COMO EXPLICARIA OS ARGUMENTOS:', color: 'var(--color-muted)' },
              { key: 'refute', label: '🗡️ COMO REFUTARIA CADA LADO:', color: 'var(--color-danger)' },
            ].map(({ key, label, color }) => (
              <div key={key}>
                <label style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color, display: 'block', marginBottom: 8, lineHeight: 1.8 }}>{label}</label>
                <textarea value={leituraFields[key]}
                  onChange={e => setLeituraFields(prev => ({ ...prev, [key]: e.target.value }))}
                  style={{ width: '100%', minHeight: 70, background: 'var(--color-surface2)', border: `4px solid ${color}`, color: 'var(--color-text)', fontFamily: 'var(--font-pixel)', fontSize: '8px', padding: '10px', resize: 'vertical', outline: 'none', lineHeight: 1.8 }}
                />
              </div>
            ))}

            <PixelButton onClick={completeLeitura} disabled={!leituraFilled} style={{ width: '100%' }}>
              🔥 CONCLUIR E GANHAR OFENSIVA
            </PixelButton>
          </div>
        )}
      </div>

      {/* Tab bar */}
      <div className="tab-bar">
        <button className="tab-bar__item" onClick={() => navigate('/')}>
          <span className="tab-bar__icon">🗺️</span>MAPA
        </button>
        <button className="tab-bar__item tab-bar__item--active">
          <span className="tab-bar__icon">⚡</span>ATIVIDADES
        </button>
        <button className="tab-bar__item" onClick={() => navigate('/bancadas')}>
          <span className="tab-bar__icon">🎭</span>BANCADAS
        </button>
      </div>

      <PixelModal isOpen={showConstrucaoSuccess} title="🎉 PARABÉNS!" onConfirm={() => setShowConstrucaoSuccess(false)} confirmText="CONTINUAR →">
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', lineHeight: 2 }}>
          Construção de caso concluída!<br />
          <span style={{ color: 'var(--color-secondary)' }}>Sua ofensiva foi atualizada! 🔥</span>
        </div>
      </PixelModal>

      <PixelModal isOpen={showLeituraSuccess} title="🎉 ANÁLISE CONCLUÍDA!" onConfirm={() => setShowLeituraSuccess(false)} confirmText="CONTINUAR →">
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '9px', lineHeight: 2 }}>
          Leitura de moção concluída!<br />
          <span style={{ color: 'var(--color-secondary)' }}>Sua ofensiva foi atualizada! 🔥</span>
        </div>
      </PixelModal>
    </div>
  );
}
