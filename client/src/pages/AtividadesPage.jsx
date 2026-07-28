import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import PixelButton from '../components/PixelButton';
import PixelCard from '../components/PixelCard';
import PixelModal from '../components/PixelModal';
import '../styles/animations.css';
import '../styles/map.css';

const MOTIONS = [
  { mocao: "EC prefere o modelo de herança testamentária em detrimento da herança rígida", infoslide: "No modelo de herança testamentária, os bens são divididos entre os herdeiros de acordo com declaração de vontade (testamento) deixada em vida pelo de cujus. No modelo de herança rígida, mais comum nos países de tradição latina, a lei prescreve forma específica para a divisão do patrimônio do falecido entre seus herdeiros legais, podendo ou não reservar parcelas menores do patrimônio para divisão testamentária." },
  { mocao: "EC lamenta o legado de Fernando Haddad no Ministério da Fazenda", infoslide: "" },
  { mocao: "EC prefere um mundo em que a visão predominante de divindade seja panteísta.", infoslide: "O panteísmo é uma doutrina filosófica e religiosa que defende que o universo, a natureza e Deus são a mesma coisa. Para os panteístas, não existe um ser criador separado do mundo ou dotado de forma humana ou consciência." },
  { mocao: "EC, enquanto líder da comunidade, promoveria mudanças na cultura do seu povo como estratégia para lidar com a integração a sociedade externa.", infoslide: "Você é líder de uma comunidade indígena que até o momento conseguiu se manter razoavelmente isolada do convívio com a sociedade brasileira. Suas estruturas políticas, formas de produção e crenças religiosas seguem em sua maioria assim como eram muitas gerações antes de você nascer. Entretanto, o avanço das mudanças climáticas está tornando significativamente mais difícil a manutenção do estilo de vida tradicional. Com essa nova realidade, medidas de aproximação (comércio, prestação de serviços, busca de auxílio estatal) passaram a ser adotadas para manutenção da comunidade." },
  { mocao: "ECAQ o período regencial fez mais mal do que bem", infoslide: "" },
  { mocao: "EC acredita que movimentos ambientalistas deveriam fazer uso de campanhas de difamação contra grandes empresas.", infoslide: "Campanha de difamação refere-se a um conjunto de ações coordenadas para destruir a reputação de uma pessoa ou organização através de propaganda negativa." },
  { mocao: "EC apoia a reforma prevista na PEC 12/2022.", infoslide: "Em maio deste ano, a Comissão de Constituição e Justiça (CCJ) aprovou a Proposta de Emenda Constitucional 12/2022, que visa acabar com a reeleição imediata para Presidente, Governadores e Prefeitos, além de propor a unificação do calendário eleitoral a partir de 2034, para eleições gerais a cada cinco anos em todos os entes federativos. O projeto está em tramitação no Congresso Nacional." },
  { mocao: "Esta Casa proibiria a utilização de arbitragem privada nas contendas que envolvam contratos entre empresas e indivíduos", infoslide: "A arbitragem privada no direito é um meio de solução de conflitos que envolve a escolha de um ou mais árbitros (normalmente advogados) para decidir uma determinada disputa fora do Poder Judiciário." },
  { mocao: "EC se opõe a persistência de categorias femininas em esportes cujo sexo biológico do atleta não é determinante para o seu desempenho", infoslide: "A reserva de categorias especiais para mulheres em esportes nos quais o sexo biológico não é determinante para o desempenho do atleta é um fenômeno que abrange várias modalidades (Xadrez, automobilismo, hipismo) e vem dividindo opiniões desde sua implementação. Em esportes desse tipo, as atletas femininas podem optar competir nas categorias principais (abertas/absolutas)." },
  { mocao: "EC se opõe à entrada de membros que não são escritores de carreira na Academia Brasileira de Letras.", infoslide: "Para fins deste debate, escritores de carreira são aquelas pessoas cujo principal ofício está na produção de textos. Imortais como Machado de Assis, Gilberto Gil e Mirian Leitão são exemplos de escritores de carreira, enquanto Fernanda Montenegro e Getúlio Vargas são exemplos de integrantes da Academia Brasileira de Letras que não são escritores de carreira." },
  { mocao: "Admitindo a reeleição de Lula em 2026, EC prevê que o Brasil irá aderir à Nova Rota da Seda até 2030.", infoslide: "" },
  { mocao: "EC prefere um mundo no qual a morte represente o fim absoluto da existência", infoslide: "" },
  { mocao: "ECAQ ativistas ambientais deveriam priorizar o apoio a organizações políticas de pauta unitária em detrimento de organizações políticas de pautas plurais.", infoslide: "Organizações políticas de pauta unitária são aquelas que defendem ativamente uma temática específica, como o Partido Verde. Por outro lado, organizações políticas de pautas plurais são aquelas que buscam defender várias pautas e interesses diferentes, MDB, PSDB e PT são exemplos." },
  { mocao: "EC, enquanto Jango, aprovaria a resistência armada.", infoslide: "Em 1964, os militares deflagraram um golpe de Estado contra o governo democrático do presidente João Goulart (Jango). Refugiado no Rio Grande do Sul, Jango recebeu de Leonel Brizola (seu cunhado e governador do estado) a proposta de resistência armada ao golpe. Jango recusou a proposta e foi para o exílio no Uruguai." },
  { mocao: "ECAQ que é do interesse dos movimentos sociais aderir à Teologia da Libertação", infoslide: "A Teologia da Libertação é um movimento teológico cristão que, valendo-se dos valores católicos ainda fortemente presentes, busca enfatizar uma leitura dos evangelhos que aponte para a necessidade de transformações sociais capazes de acabar com a pobreza e a injustiça social." },
  { mocao: "ECAQ as democracias devem aplicar o princípio da reciprocidade econômica antes de recorrer às instituições multilaterais", infoslide: "Em julho de 2025, o Presidente dos Estados Unidos, Donald Trump, anunciou o \"tarifaço\", a imposição de tarifa de 50% sobre produtos brasileiros, justificando-se na disparidade tarifária que o Brasil impõe sobre produtos americanos. O Brasil recorreu à Organização Mundial do Comércio (OMC) para contestar as medidas. O princípio de reciprocidade econômica implica que cada país aplique as mesmas tarifas e barreiras comerciais que o país parceiro aplica sobre seus produtos." },
  { mocao: "Assumindo a existência dessa tecnologia, Essa Casa adotaria o Cognify", infoslide: "Cognify, desenvolvido por Hashem Al-Ghaili, é uma abordagem futurista de reabilitação criminal que combina inteligência artificial com neurociência. A tecnologia implanta memórias artificiais de crimes cometidos na perspectiva da vítima nos criminosos condenados, fazendo com que eles vivenciem o impacto de suas ações. O processo dura minutos, mas os condenados experimentam anos de memórias comprimidas." },
  { mocao: "Esta Casa prefere um mundo em que toda arte seja anônima para sempre.", infoslide: "" },
  { mocao: "Esta Casa acredita que os bancos centrais deveriam ter o direito de vetar políticas econômicas.", infoslide: "" },
  { mocao: "Esta Casa apoia o movimento pelo voto independente.", infoslide: "O movimento pelo voto independente é um movimento político em crescimento que rejeita a ideia de partidos políticos formalmente organizados e defende que os candidatos devem se apresentar ao eleitorado com base em seus méritos individuais, sem filiação partidária." },
  { mocao: "Esta Casa acredita que os Estados Unidos deveriam reconhecer o novo governo da Síria", infoslide: "Em dezembro de 2024, rebeldes sírios liderados pela organização islâmica Hay'at Tahrir al-Sham (HTS) e apoiados pela Turquia derrubaram o governo do ditador Bashar Al-Assad, que governava a Síria desde o ano 2000. Após a queda de Assad, o líder da HTS, Abu Mohammad al-Jolani, assumiu o controle de Damasco e prometeu criar um governo de transição inclusivo." },
  { mocao: "Esta Casa, enquanto movimento ambientalista, priorizaria medidas de adaptação às mudanças climáticas (como construção de diques e exploração de habitats alternativos) em detrimento da mitigação (como impostos sobre carbono, compensações de carbono e reflorestamento).", infoslide: "" },
  { mocao: "Essa Casa Acredita Que é do interesse da Igreja Católica a proclamação ex cathedra dos princípios da Fiducia Supplicans", infoslide: "Publicado em 2023, a \"Fiducia Supplicans\" foi uma declaração feita pelo Vaticano que autorizava padres a concederem bençãos à casais em \"situações irregulares\" (divorciados, recasados) e a casais do mesmo sexo, desde que não haja aprovação da união em si. A proclamação ex cathedra é a mais elevada forma de magistério papal no catolicismo, sendo considerada infalível e irreformável." },
  { mocao: "Essa Casa acredita que a ascensão do ativismo digital pelo Movimento Palestina Livre causou mais danos do que benefícios.", infoslide: "Ativismo digital refere-se ao uso de ferramentas e plataformas digitais, como redes sociais, sites e aplicativos móveis, para promover causas sociais, políticas ou ambientais. O Movimento Palestina Livre (Free Palestine Movement) é um movimento global que defende os direitos do povo palestino, incluindo o fim da ocupação israelense, o direito ao retorno dos refugiados e a criação de um Estado palestino independente." },
  { mocao: "EC prefere um mundo fundamentado em ideais pirronistas.", infoslide: "O Pirronismo é uma filosofia que se baseia na ideia de que todo argumento requer uma prova, e essa prova, por sua vez, também precisa ser demonstrada, e assim por diante infinitamente. Isso torna impossível que qualquer argumento seja definitivamente provado, portanto, todas as questões e situações são incertas, e o sábio deve suspender o juízo." },
  { mocao: "EC permitiria que governos democráticos anulem decisões do supremo tribunal/tribunal constitucional com maioria simples no legislativo.", infoslide: "" },
  { mocao: "Esta casa prefere um mundo onde todas as campanhas políticas e eleições subsequentes fossem limitadas a uma única semana do calendário", infoslide: "Para efeitos deste debate, as campanhas políticas abrangem coisas como angariação de fundos, sondagens de opinião, anúncios políticos e discussões públicas em torno das candidaturas. As eleições em si estão incluídas dentro deste período de uma semana." },
  { mocao: "Ao desafiar instituições tradicionalmente discriminatórias, ECAQ os movimentos pelos direitos das minorias devem buscar maior representação nessas instituições, em vez de se oporem à sua existência ou tentarem limitar seu poder", infoslide: "" },
  { mocao: "EC se opõe à glorificação da 'vontade de lutar'", infoslide: "A \"vontade de lutar\" refere-se à decisão tomada pelos combatentes de prolongar um conflito que consideram justo, apesar das poucas probabilidades de sucesso ou dos custos humanos e materiais excessivos." },
  { mocao: "ECAQ a Aliança do Pacífico deve introduzir uma moeda comum", infoslide: "A Aliança do Pacífico (em espanhol: Alianza del Pacífico) é um bloco comercial latino-americano, formado pelo Chile, Colômbia, México e Peru." },
  { mocao: "Supondo que a tecnologia exista, EC apoia sua implementação em escolas de ensino médio.", infoslide: "Existe uma tecnologia que determina com precisão a profissão e o local de trabalho de uma pessoa que melhor se adequam a ela, de acordo com a análise de seu perfil psicológico, aptidões naturais e interesses pessoais." },
  { mocao: "EC prefere o sincretismo religioso em detrimento da independência religiosa", infoslide: "Sincretismo religioso é a combinação de duas ou mais religiões em uma nova expressão de fé, podendo fundir práticas, crenças, doutrinas, divindades e rituais de diferentes tradições religiosas." },
  { mocao: "Esta Casa acredita que os partidos de oposição em democracias liberais devem se voltar fortemente para o empoderamento das mulheres como foco principal de sua campanha.", infoslide: "" },
  { mocao: "Esta casa acredita que o Brasil deveria adotar o Modelo Multicultural em detrimento do Modelo Assimilacionista", infoslide: "Existem dois modelos de integração cultural de imigrantes: O Modelo assimilacionista reforça uma cultura nacional única e preza pela manutenção da língua e dos costumes da cultura majoritária. O Modelo multicultural permite que culturas diferentes coexistam e sejam preservadas dentro de um mesmo Estado." },
  { mocao: "Esta casa prefere um mundo em que toda a pesquisa e desenvolvimento de Inteligência Artificial (IA) sejam realizados por um único órgão unificado em vez de muitas entidades diferentes.", infoslide: "" },
  { mocao: "ECAQ é do interesse da China a internacionalização do yuan", infoslide: "" },
  { mocao: "ECL a narrativa de que devemos procurar sentido/propósito no trabalho.", infoslide: "" },
  { mocao: "Esta casa proibiria a propriedade privada de arte culturalmente significativa.", infoslide: "" },
  { mocao: "EC lamenta o Grande Cisma do Oriente", infoslide: "O Século XI marcou um grande evento na história do cristianismo: o Cisma do Oriente, que dividiu a comunidade cristã entre Oriente e Ocidente. As causas foram diversas: disputas de poder entre Roma e Constantinopla, diferenças doutrinárias como a questão do Filioque, e divergências sobre práticas litúrgicas e disciplinares." },
  { mocao: "Esta casa, como o governo Panóptico, redistribuiria a felicidade", infoslide: "Panóptico é um estado tecnocrático futurista. O governo descobriu uma tecnologia que pode quantificar e medir, com certeza, os níveis de felicidade de cada indivíduo. Usando essa tecnologia, é possível redistribuir parte da felicidade de pessoas muito felizes para pessoas infelizes." },
  { mocao: "ECAQ movimentos sociais devem enfatizar narrativas idealistas em detrimento de realistas", infoslide: "Correntes de pensamento idealista acreditam que as coisas devem ser representadas por uma perspectiva ideal, o modelo sonhado. Correntes de pensamento realista acreditam que as coisas devem ser representadas como são na realidade, sem embelezamento." },
  { mocao: "Esta Casa Apoia a implementação de um Pacto de Esquecimento em estados pós-conflito", infoslide: "Um Pacto de Esquecimento é um acordo político após a queda de uma ditadura. O pacto é feito entre os principais partidos políticos para evitar o conflito e garantir a estabilidade política, optando por não investigar, processar ou punir os responsáveis pelos abusos cometidos durante a ditadura." },
];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function LeituraSection({ title, color, children }) {
  return (
    <div style={{
      background: 'var(--color-surface)',
      padding: '16px',
      boxShadow: `0 -4px 0 0 ${color}, 4px 0 0 0 ${color}, 0 4px 0 0 ${color}, -4px 0 0 0 ${color}`,
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', color, marginBottom: 4 }}>{title}</div>
      {children}
    </div>
  );
}

function LeituraField({ label, value, onChange, minHeight = 60, placeholder = '' }) {
  const ta = {
    width: '100%', minHeight, background: 'var(--color-surface2)',
    border: '4px solid var(--color-border)', color: 'var(--color-text)',
    fontFamily: 'var(--font-pixel)', fontSize: '8px', padding: '10px',
    resize: 'vertical', outline: 'none', lineHeight: 1.8,
  };
  return (
    <div>
      {label && <label style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', display: 'block', marginBottom: 6, lineHeight: 1.8 }}>{label}</label>}
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={ta} />
    </div>
  );
}

export default function AtividadesPage({ userId, onComplete }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('construcao');

  const [motion, setMotion] = useState(null);
  const [timerPhase, setTimerPhase] = useState(null);
  const [timeLeft, setTimeLeft] = useState(900);
  const [notes, setNotes] = useState('');
  const [showConstrucaoSuccess, setShowConstrucaoSuccess] = useState(false);
  const timerRef = useRef(null);

  const [leitura, setLeitura] = useState({
    infoslide: '', mocao: '',
    intro: '', resolve: '', importance: '',
    modelagem: '',
    arg1_flag: '', arg1_quem: '', arg1_pq: '', arg1_mat: '', arg1_afetado: '', arg1_como: '',
    arg2_flag: '', arg2_quem: '', arg2_pq: '', arg2_mat: '', arg2_afetado: '', arg2_como: '',
    arg3_flag: '', arg3_quem: '', arg3_pq: '', arg3_mat: '', arg3_afetado: '', arg3_como: '',
    arg4_flag: '', arg4_quem: '', arg4_pq: '', arg4_mat: '', arg4_afetado: '', arg4_como: '',
    metricas: '', clashs: '', pq_importa: '', pq_superior: '',
    notas: '',
  });
  const [showLeituraSuccess, setShowLeituraSuccess] = useState(false);

  function setL(key, val) {
    setLeitura(prev => ({ ...prev, [key]: val }));
  }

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

  const leituraFilled = leitura.mocao.trim() || leitura.arg1_flag.trim() || leitura.notas.trim();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingBottom: 70 }}>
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
                  {motion.mocao}
                </div>
                {motion.infoslide && (
                  <div style={{
                    marginTop: 12,
                    padding: '10px 12px',
                    background: 'var(--color-surface2)',
                    borderLeft: '4px solid var(--color-secondary)',
                  }}>
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '6px', color: 'var(--color-secondary)', marginBottom: 6 }}>📋 INFOSLIDE:</div>
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', color: 'var(--color-muted)', lineHeight: 2 }}>
                      {motion.infoslide}
                    </div>
                  </div>
                )}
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
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--color-secondary)', lineHeight: 1.8 }}>
              🔍 LEITURA DE MOÇÃO
            </div>

            {/* Cabeçalho */}
            <LeituraSection title="📋 CABEÇALHO" color="var(--color-accent)">
              <LeituraField label="Infoslide:" value={leitura.infoslide} onChange={v => setL('infoslide', v)} minHeight={60} />
              <LeituraField label="Moção:" value={leitura.mocao} onChange={v => setL('mocao', v)} minHeight={50} />
            </LeituraSection>

            {/* Introdução */}
            <LeituraSection title="📖 INTRODUÇÃO" color="var(--color-primary)">
              <LeituraField label="O que buscamos resolver:" value={leitura.intro} onChange={v => setL('intro', v)} />
              <LeituraField label="Por que isso é importante / O que isso faz com o debate:" value={leitura.resolve} onChange={v => setL('resolve', v)} />
            </LeituraSection>

            {/* Modelagem */}
            <LeituraSection title="⚙️ MODELAGEM" color="var(--color-secondary)">
              <LeituraField label="Modelo de política / Contrafactual:" value={leitura.modelagem} onChange={v => setL('modelagem', v)} />
            </LeituraSection>

            {/* Argumento 1 */}
            <LeituraSection title="⚔️ ARGUMENTO 1" color="#4a90d9">
              <LeituraField label="(i) Flagging:" value={leitura.arg1_flag} onChange={v => setL('arg1_flag', v)} minHeight={40} />
              <LeituraField label="(ii) Quem produz esse impacto?" value={leitura.arg1_quem} onChange={v => setL('arg1_quem', v)} minHeight={40} />
              <LeituraField label="(ii) Por que produz esse impacto?" value={leitura.arg1_pq} onChange={v => setL('arg1_pq', v)} />
              <LeituraField label="(iii) Como esses impactos se parecem? (materialização)" value={leitura.arg1_mat} onChange={v => setL('arg1_mat', v)} />
              <LeituraField label="(iii) Quem é afetado pelos impactos?" value={leitura.arg1_afetado} onChange={v => setL('arg1_afetado', v)} minHeight={40} />
              <LeituraField label="(iii) Como esse grupo é afetado?" value={leitura.arg1_como} onChange={v => setL('arg1_como', v)} />
            </LeituraSection>

            {/* Argumento 2 */}
            <LeituraSection title="⚔️ ARGUMENTO 2" color="#4a90d9">
              <LeituraField label="(i) Flagging:" value={leitura.arg2_flag} onChange={v => setL('arg2_flag', v)} minHeight={40} />
              <LeituraField label="(ii) Quem produz esse impacto?" value={leitura.arg2_quem} onChange={v => setL('arg2_quem', v)} minHeight={40} />
              <LeituraField label="(ii) Por que produz esse impacto?" value={leitura.arg2_pq} onChange={v => setL('arg2_pq', v)} />
              <LeituraField label="(iii) Como esses impactos se parecem? (materialização)" value={leitura.arg2_mat} onChange={v => setL('arg2_mat', v)} />
              <LeituraField label="(iii) Quem é afetado pelos impactos?" value={leitura.arg2_afetado} onChange={v => setL('arg2_afetado', v)} minHeight={40} />
              <LeituraField label="(iii) Como esse grupo é afetado?" value={leitura.arg2_como} onChange={v => setL('arg2_como', v)} />
            </LeituraSection>

            {/* Argumento 3 */}
            <LeituraSection title="🛡️ ARGUMENTO 3" color="#9b59b6">
              <LeituraField label="(i) Flagging:" value={leitura.arg3_flag} onChange={v => setL('arg3_flag', v)} minHeight={40} />
              <LeituraField label="(ii) Quem produz esse impacto?" value={leitura.arg3_quem} onChange={v => setL('arg3_quem', v)} minHeight={40} />
              <LeituraField label="(ii) Por que produz esse impacto?" value={leitura.arg3_pq} onChange={v => setL('arg3_pq', v)} />
              <LeituraField label="(iii) Como esses impactos se parecem? (materialização)" value={leitura.arg3_mat} onChange={v => setL('arg3_mat', v)} />
              <LeituraField label="(iii) Quem é afetado pelos impactos?" value={leitura.arg3_afetado} onChange={v => setL('arg3_afetado', v)} minHeight={40} />
              <LeituraField label="(iii) Como esse grupo é afetado?" value={leitura.arg3_como} onChange={v => setL('arg3_como', v)} />
            </LeituraSection>

            {/* Argumento 4 */}
            <LeituraSection title="🛡️ ARGUMENTO 4" color="#9b59b6">
              <LeituraField label="(i) Flagging:" value={leitura.arg4_flag} onChange={v => setL('arg4_flag', v)} minHeight={40} />
              <LeituraField label="(ii) Quem produz esse impacto?" value={leitura.arg4_quem} onChange={v => setL('arg4_quem', v)} minHeight={40} />
              <LeituraField label="(ii) Por que produz esse impacto?" value={leitura.arg4_pq} onChange={v => setL('arg4_pq', v)} />
              <LeituraField label="(iii) Como esses impactos se parecem? (materialização)" value={leitura.arg4_mat} onChange={v => setL('arg4_mat', v)} />
              <LeituraField label="(iii) Quem é afetado pelos impactos?" value={leitura.arg4_afetado} onChange={v => setL('arg4_afetado', v)} minHeight={40} />
              <LeituraField label="(iii) Como esse grupo é afetado?" value={leitura.arg4_como} onChange={v => setL('arg4_como', v)} />
            </LeituraSection>

            {/* Sopesamento */}
            <LeituraSection title="⚖️ MÉTRICAS E SOPESAMENTO" color="var(--color-secondary)">
              <LeituraField label="Métricas:" value={leitura.metricas} onChange={v => setL('metricas', v)} />
              <LeituraField label="Clashs:" value={leitura.clashs} onChange={v => setL('clashs', v)} />
              <LeituraField label="Por que isso é o que mais importa:" value={leitura.pq_importa} onChange={v => setL('pq_importa', v)} />
              <LeituraField label="Por que o meu lado é superior:" value={leitura.pq_superior} onChange={v => setL('pq_superior', v)} />
            </LeituraSection>

            {/* Notas */}
            <LeituraSection title="📝 ANOTAÇÕES GERAIS" color="var(--color-muted)">
              <LeituraField label="" value={leitura.notas} onChange={v => setL('notas', v)} minHeight={80} placeholder="Qualquer outra observação..." />
            </LeituraSection>

            <PixelButton onClick={completeLeitura} disabled={!leituraFilled} style={{ width: '100%' }}>
              🔥 CONCLUIR E GANHAR OFENSIVA
            </PixelButton>
          </div>
        )}
      </div>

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
