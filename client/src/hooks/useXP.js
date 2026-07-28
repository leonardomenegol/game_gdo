import { useMemo } from 'react';

const XP_VIDEO = 10;
const XP_ATIVIDADE = 20;

// 5 vídeos = 50 XP → Jovem
// 15 vídeos = 150 XP → Adulto
// 30 vídeos = 300 XP → Campeão
// 60 vídeos = 600 XP → Lendário
const PHASES = [
  { name: 'Filhote',  minXP: 0,   maxXP: 49  },
  { name: 'Jovem',    minXP: 50,  maxXP: 149 },
  { name: 'Adulto',   minXP: 150, maxXP: 299 },
  { name: 'Campeão',  minXP: 300, maxXP: 599 },
  { name: 'Lendário', minXP: 600, maxXP: Infinity },
];

export function getPhase(xp) {
  return PHASES.find(p => xp >= p.minXP && xp <= p.maxXP) || PHASES[PHASES.length - 1];
}

export function useXP(progress) {
  return useMemo(() => {
    const totalXP = (progress || []).reduce((sum, p) => {
      return sum + (p.section === 'atividade' ? XP_ATIVIDADE : XP_VIDEO);
    }, 0);

    const phase = getPhase(totalXP);
    const xpInPhase = totalXP - phase.minXP;
    const xpNeeded = phase.maxXP === Infinity ? 200 : phase.maxXP - phase.minXP;
    const pct = Math.min(100, Math.round((xpInPhase / xpNeeded) * 100));
    // level = display number inside the phase (1-based)
    const level = Math.floor(xpInPhase / 10) + 1;

    return { xp: totalXP, level, phase, xpInLevel: xpInPhase % 10, xpNeeded: 10, pct };
  }, [progress]);
}
