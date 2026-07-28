import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import PixelButton from '../components/PixelButton';
import PixelCard from '../components/PixelCard';
import PixelModal from '../components/PixelModal';
import '../styles/animations.css';
import '../styles/map.css';

const MOTIONS = [
  "Nas artes, EC prefere críticas sociais feitas pela comédia em detrimento da tragédia.",
  "EC prefere o modelo de herança testamentária em detrimento da herança rígida",
  "EC lamenta o legado de Fernando Haddad no Ministério da Fazenda",
  "EC prefere um mundo em que a visão predominante de divindade seja panteísta.",
  "EC, enquanto líder da comunidade, promoveria mudanças na cultura do seu povo como estratégia para lidar com a integração a sociedade externa.",
  "ECAQ o período regencial fez mais mal do que bem",
  "EC acredita que movimentos ambientalistas deveriam fazer uso de campanhas de difamação contra grandes empresas.",
  "EC apoia a reforma prevista na PEC 12/2022.",
  "Esta Casa proibiria a utilização de arbitragem privada nas contendas que envolvam contratos entre empresas e indivíduos",
  "EC se opõe a persistência de categorias femininas em esportes cujo sexo biológico do atleta não é determinante para o seu desempenho",
  "EC se opõe à entrada de membros que não são escritores de carreira na Academia Brasileira de Letras.",
  "Admitindo a reeleição de Lula em 2026, EC prevê que o Brasil irá aderir à Nova Rota da Seda até 2030.",
  "EC prefere um mundo no qual a morte represente o fim absoluto da existência",
  "ECAQ ativistas ambientais deveriam priorizar o apoio a organizações políticas de pauta unitária em detrimento de organizações políticas de pautas plurais.",
  "EC, enquanto Jango, aprovaria a resistência armada.",
  "ECAQ que é do interesse dos movimentos sociais aderir à Teologia da Libertação",
  "ECAQ as democracias devem aplicar o princípio da reciprocidade econômica antes de recorrer às instituições multilaterais",
  "Assumindo a existência dessa tecnologia, Essa Casa adotaria o Cognify",
  "Esta Casa prefere um mundo em que toda arte seja anônima para sempre.",
  "Esta Casa acredita que os bancos centrais deveriam ter o direito de vetar políticas econômicas.",
  "Esta Casa apoia o movimento pelo voto independente.",
  "Esta Casa acredita que os Estados Unidos deveriam reconhecer o novo governo da Síria",
  "Esta Casa, enquanto movimento ambientalista, priorizaria medidas de adaptação às mudanças climáticas em detrimento da mitigação.",
  "Essa Casa Acredita Que é do interesse da Igreja Católica a proclamação ex cathedra dos princípios da Fiducia Supplicans",
  "Essa Casa acredita que a ascensão do ativismo digital pelo Movimento Palestina Livre causou mais danos do que benefícios.",
  "EC prefere um mundo fundamentado em ideais pirronistas.",
  "EC permitiria que governos democráticos anulem decisões do supremo tribunal/tribunal constitucional com maioria simples no legislativo.",
  "Esta casa prefere um mundo onde todas as campanhas políticas e eleições subsequentes fossem limitadas a uma única semana do calendário",
  "Ao desafiar instituições tradicionalmente discriminatórias, ECAQ os movimentos pelos direitos das minorias devem buscar maior representação nessas instituições, em vez de se oporem à sua existência ou tentarem limitar seu poder",
  "EC se opõe à glorificação da 'vontade de lutar'",
  "ECAQ a Aliança do Pacífico deve introduzir uma moeda comum",
  "Supondo que a tecnologia exista, EC apoia sua implementação em escolas de ensino médio.",
  "EC prefere o sincretismo religioso em detrimento da independência religiosa",
  "Esta Casa acredita que os partidos de oposição em democracias liberais devem se voltar fortemente para o empoderamento das mulheres como foco principal de sua campanha.",
  "Esta casa acredita que o Brasil deveria adotar o Modelo Multicultural em detrimento do Modelo Assimilacionista",
  "Esta casa prefere um mundo em que toda a pesquisa e desenvolvimento de Inteligência Artificial sejam realizados por um único órgão unificado em vez de muitas entidades diferentes.",
  "ECAQ é do interesse da China a internacionalização do yuan",
  "ECL a narrativa de que devemos procurar sentido/propósito no trabalho.",
  "Esta casa proibiria a propriedade privada de arte culturalmente significativa.",
  "EC lamenta o Grande Cisma do Oriente",
  "Esta casa, como o governo Panóptico, redistribuiria a felicidade",
  "ECAQ movimentos sociais devem enfatizar narrativas idealistas em detrimento de realistas",
  "Esta Casa Apoia a implementação de um Pacto de Esquecimento em estados pós-conflito",
  "EC, no lugar do Governo bolsonaro, abandonaria o discurso de 'nova política' e faria coalizões com partidos políticos no congresso nacional",
  "Esta Casa lamenta o surgimento e ascensão de aplicativos de namoro (por exemplo, Tinder, Grindr, Happn, Badoo etc.)",
  "EC implementaria um programa de criação de habitação social em áreas de alta riqueza",
  "Diante de uma situação elevada de desemprego, Esta Casa relaxaria temporariamente e significativamente as garantias trabalhistas, incluindo salário mínimo e jornada de trabalho",
  "EC prefere que o STF adote a autocontenção judicial em detrimento do ativismo judicial",
  "Esta Casa acredita que o movimento feminista deve se opor à ascensão de produtos e serviços comerciais destinados a ajudar as mulheres a se protegerem de agressões sexuais e assédio.",
  "EC usaria a tecnologia Arkangel",
  "EC concederia aos aliens que vivem atualmente no Planeta Terra a cidadania",
  "Esta Casa aboliria todas as limitações à liberdade de Expressão",
  "Esta Casa facilitaria o porte e a posse de armas pela população",
  "Esta Casa lamenta a crença generalizada de que a maternidade é uma experiência gratificante",
  "Esta Casa, enquanto feminista, oporia-se ao capitalismo",
  "Considerando o resultado das eleições, Esta Casa acredita que a democracia brasileira está em risco",
  "Esta Casa considera que o governo do Partido dos Trabalhadores foi mais positivo do que negativo para o Brasil",
  "Esta Casa usaria uma máquina capaz de informar ao usuário a data e a hora exatas em que irá morrer.",
  "Esta Casa proibiria o ensino sobre diversidade sexual e de gênero nas escolas de educação infantil e fundamental",
  "Esta Casa, enquanto indivíduo, preferiria não ser adepta de nenhuma religião",
  "Esta Casa instituiria o voto facultativo nas eleições brasileiras a partir de 2022",
  "Esta casa incentivaria a criação e o acesso a androides realistas que simulam relacionamentos românticos",
  "Esta Casa considera mais benéfico para a sociedade que instituições culturais de relevante valor histórico sejam administradas pela iniciativa privada do que pelo Estado",
  "Esta Casa, enquanto Poder Constituinte Originário, permitiria a pena de morte",
  "Esta Casa é a favor da regulamentação da prostituição como profissão oficialmente reconhecida pelo Estado",
  "Esta Casa é a favor da desmilitarização da polícia militar no Brasil",
  "Esta Casa acredita que Lula foi preso por motivações políticas",
  "Esta Casa acredita que dinheiro não traz felicidade",
  "Esta Casa condena a ocupação popular de prédios abandonados para fins de moradia",
  "Esta Casa é a favor de uma ofensiva liderada pelos EUA na Síria a fim de destituir Bashar Al Assad",
  "Esta Casa acredita que é mais benéfico para uma pessoa ser individualista do que ser altruísta",
  "Esta Casa acredita que o Rio de Janeiro deve ser novamente a Capital do Brasil",
  "Esta Casa defende a pirataria como meio para obtenção de cultura",
  "Esta Casa defende uma conduta moral na qual os fins justificam os meios",
  "Esta Casa entende que o uso de transgênicos é prejudicial",
  "Esta Casa Repudia a exposição Queermuseu",
  "Esta Casa defende a Reforma do Ensino Médio",
  "Esta Casa defende o Instituto da Delação premiada como legítimo e compatível com o Sistema Jurídico Brasileiro",
  "Esta casa Proibiria o Funk",
  "Esta casa acredita que Capitu Traiu Bentinho",
  "Esta casa considera que as manifestações anônimas na internet não extrapolam o direito à liberdade de Expressão",
  "Esta Casa Defende a Existência de Deus",
  "Esta casa acredita em Astrologia",
  "Esta casa acredita que é possível acabar com a crise histórica entre Palestina e Israel",
  "Esta casa, no lugar do Presidente Trump, invadiria a Coreia do Norte para destituir Kim Jong-un",
  "Esta casa repudia a reforma trabalhista",
  "Esta casa legalizaria a prática do aborto no Brasil",
  "Esta casa defende a legalização do comércio e do uso da maconha",
  "Esta casa é contra a privatização da Petrobras",
  "Esta casa considera as ocupações em escolas e universidades meios legítimos de manifestação e de protesto",
  "Esta casa é contra a privatização do sistema carcerário",
  "Esta casa acredita que o capitalismo é o melhor sistema econômico",
  "Esta casa defende o direito da população possuir armas de fogo",
  "Esta casa defende a redução da maioridade penal para 16 anos em qualquer crime.",
  "Esta casa acredita que é dever dos estados democráticos receberem imigrantes oriundos de zonas de conflito.",
  "Esta casa entende que o Impeachment da Presidente Dilma Roussef foi um golpe.",
  "Esta casa legalizaria a Eutanásia quando a morte do paciente for inevitável.",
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
