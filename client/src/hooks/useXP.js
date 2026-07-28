import { useMemo } from 'react';

const XP_VIDEO = 10;
const XP_ATIVIDADE = 20;

// Phases defined by total XP thresholds.
// Rough content volume: ~50 videos (500 XP) + atividades.
// Filhote:  0   – 99   XP  (~0-10 videos)
// Jovem:    100 – 249  XP  (~10-25 videos)
// Adulto:   250 – 499  XP  (~25-50 videos)
// Campeão:  500 – 799  XP  (~50-80 videos/atividades)
// Lendário: 800+        XP
const PHASES = [
  { name: 'Filhote',  minXP: 0,   maxXP: 99  },
  { name: 'Jovem',    minXP: 100, maxXP: 249 },
  { name: 'Adulto',   minXP: 250, maxXP: 499 },
  { name: 'Campeão',  minXP: 500, maxXP: 799 },
  { name: 'Lendário', minXP: 800, maxXP: Infinity },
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
