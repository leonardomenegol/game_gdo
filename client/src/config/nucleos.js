// ==============================================================
// ARQUIVO DE CONFIGURAÇÃO DE VÍDEOS
// Para adicionar um vídeo: copie um objeto { id, title, url }
// e cole dentro do array "videos" do núcleo desejado.
// O id deve ser único em TODOS os núcleos.
// ==============================================================

export const NUCLEOS = [
  {
    id: 1,
    slug: "analise-mocao",
    title: "Análise de Moção",
    icon: "🔍",
    color: "#4a90d9",
    videos: [
      { id: "analise-mocao-v1", title: "Module 3: Intro to motion types (Overview) – Teck Wei Tan", url: "https://www.youtube.com/watch?v=xL3GbaSRFaQ" },
      { id: "analise-mocao-v2", title: "Module 3: Definitions, fiat and models – Mubarrat Wassey", url: "https://www.youtube.com/watch?v=x2mE1tYxm_0" },
      { id: "analise-mocao-v3", title: "Module 3: Analysing motions, Part 1 of 2 – Amrit Agastia", url: "https://www.youtube.com/watch?v=JRvoC_CEz8I" },
      { id: "analise-mocao-v4", title: "Module 3: Analysing motions, Part 2 of 2 – Sooyoung Park", url: "https://www.youtube.com/watch?v=ulqU8fqX3lQ" },
    ],
  },
  {
    id: 2,
    slug: "framing",
    title: "Framing",
    icon: "🖼️",
    color: "#7b68ee",
    videos: [
      { id: "framing-v1", title: "Framing no Debate", url: "https://www.youtube.com/watch?v=LI473972Ois&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=40" },
    ],
  },
  {
    id: 3,
    slug: "estruturacao-argumentos",
    title: "Estruturação de Argumentos",
    icon: "🏗️",
    color: "#20b2aa",
    videos: [
      { id: "estruturacao-v1", title: "Estruturação de Argumentos", url: "https://www.youtube.com/watch?v=quBspwMlgUw&t=92s" },
    ],
  },
  {
    id: 4,
    slug: "material-construtivo",
    title: "Material Construtivo e Análise",
    icon: "🧱",
    color: "#cd853f",
    videos: [
      { id: "material-v1", title: "Material Construtivo e Análise – Parte 1", url: "https://www.youtube.com/watch?v=oS4H5tVzsls&t=188s" },
      { id: "material-v2", title: "Material Construtivo e Análise – Parte 2", url: "https://www.youtube.com/watch?v=j90uYCNSuMU&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=63" },
    ],
  },
  {
    id: 5,
    slug: "onus-de-prova",
    title: "Ônus de Prova",
    icon: "⚖️",
    color: "#dc143c",
    videos: [
      { id: "onus-v1", title: "Ônus de Prova", url: "https://www.youtube.com/watch?v=qHX-PZQe2QQ&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=2" },
    ],
  },
  {
    id: 6,
    slug: "refutacao",
    title: "Refutação",
    icon: "🗡️",
    color: "#ff6347",
    videos: [
      { id: "refutacao-v1", title: "Refutação", url: "https://www.youtube.com/watch?v=0P82SwA7Zhk" },
    ],
  },
  {
    id: 7,
    slug: "refutacao-engajamento",
    title: "Refutação e Engajamento",
    icon: "⚔️",
    color: "#ff8c00",
    videos: [
      { id: "refutacao-engajamento-v1", title: "Refutação e Engajamento", url: "https://www.youtube.com/watch?v=twPzlBM9lAk" },
    ],
  },
  {
    id: 8,
    slug: "estrategia-sopesamento",
    title: "Estratégia/Sopesamento/Priorização",
    icon: "🎯",
    color: "#9acd32",
    videos: [
      { id: "estrategia-v1", title: "Estratégia e Sopesamento – Parte 1", url: "https://www.youtube.com/watch?v=P4F2RkOtO4w" },
      { id: "estrategia-v2", title: "Estratégia e Sopesamento – Parte 2", url: "https://www.youtube.com/watch?v=fl7UizpL48A&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=19" },
      { id: "estrategia-v3", title: "Estratégia e Sopesamento – Parte 3", url: "https://www.youtube.com/watch?v=Zs_CUo2rnMw&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=22" },
      { id: "estrategia-v4", title: "Estratégia e Sopesamento – Parte 4", url: "https://www.youtube.com/watch?v=j3n8RHSME2U&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=23" },
      { id: "estrategia-v5", title: "Estratégia e Sopesamento – Parte 5", url: "https://www.youtube.com/watch?v=rYejBHkmiuA&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=38" },
    ],
  },
  {
    id: 9,
    slug: "clashs-priorizacao",
    title: "Clashs e Priorização",
    icon: "💥",
    color: "#58cc02",
    videos: [
      { id: "clashs-v1", title: "Clashs e Priorização", url: "https://www.youtube.com/watch?v=aRVKWCYvo-c&t=4s" },
    ],
  },
  {
    id: 10,
    slug: "argumentos-principiologicos",
    title: "ARGUMENTOS PRINCIPIOLÓGICOS",
    icon: "📜",
    color: "#ffd700",
    videos: [
      { id: "principiologicos-v1", title: "Argumentos Principiológicos – Parte 1", url: "https://www.youtube.com/watch?v=fuD6f7W5JWo" },
      { id: "principiologicos-v2", title: "Argumentos Principiológicos – Parte 2", url: "https://www.youtube.com/watch?v=K5Ia7Z-Urbc&t=6s" },
    ],
  },
  {
    id: 11,
    slug: "metadebate",
    title: "Metadebate",
    icon: "🌀",
    color: "#da70d6",
    videos: [
      { id: "metadebate-v1", title: "Metadebate", url: "https://www.youtube.com/watch?v=ub-msK32jU0" },
    ],
  },
  {
    id: 12,
    slug: "estrategia-posicoes",
    title: "Estratégia de Posições",
    icon: "♟️",
    color: "#ff69b4",
    videos: [
      { id: "posicoes-v1", title: "Estratégia de Posições", url: "https://www.youtube.com/watch?v=35QMP6wGkYw&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=35" },
    ],
  },
];

export const BANCADAS = [
  {
    id: "first-prop",
    title: "First Proposition",
    icon: "👑",
    color: "#ffd700",
    videos: [
      { id: "firstprop-v1", title: "Will Jones on First Proposition – Part 1", url: "https://www.youtube.com/watch?v=VQMQm22txFM&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=70" },
      { id: "firstprop-v2", title: "Will Jones on First Proposition – Part 2", url: "https://www.youtube.com/watch?v=0e6MMeEz5CY" },
      { id: "firstprop-v3", title: "Will Jones on First Proposition – Part 3", url: "https://www.youtube.com/watch?v=tLGK6zddxmc&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=68" },
      { id: "firstprop-v4", title: "Will Jones on First Proposition – Part 4", url: "https://www.youtube.com/watch?v=zkq6ILMZasE&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=67" },
    ],
  },
  {
    id: "primeiras-falas",
    title: "Primeiras Falas",
    icon: "🎤",
    color: "#4a90d9",
    videos: [
      { id: "primeiras-v1", title: "Primeiras Falas – Parte 1", url: "https://www.youtube.com/watch?v=pXkpwMQbMKo" },
      { id: "primeiras-v2", title: "Primeiras Falas – Parte 2", url: "https://www.youtube.com/watch?v=j372wI-J4zI" },
    ],
  },
  {
    id: "segundas-falas",
    title: "Segundas Falas",
    icon: "🎙️",
    color: "#58cc02",
    videos: [
      { id: "segundas-v1", title: "Segundas Falas – Parte 1", url: "https://www.youtube.com/watch?v=LXd0MrUvmn4&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=73" },
      { id: "segundas-v2", title: "Segundas Falas – Parte 2", url: "https://www.youtube.com/watch?v=4REE9iC5MCw&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=13" },
      { id: "segundas-v3", title: "Segundas Falas – Parte 3", url: "https://www.youtube.com/watch?v=s4_GLW4Wni0&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=22" },
      { id: "segundas-v4", title: "Segundas Falas – Parte 4", url: "https://www.youtube.com/watch?v=Od90wCa-Q80&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=33" },
      { id: "segundas-v5", title: "Segundas Falas – Parte 5", url: "https://www.youtube.com/watch?v=acXxhooa73c&list=PL__E3qPo3W2zf0Xxks3KPm6RGB53LCZmg&index=52" },
    ],
  },
];

export function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?cc_load_policy=1&cc_lang_pref=pt-BR&hl=pt-BR` : null;
}
