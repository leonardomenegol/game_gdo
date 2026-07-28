import { useMemo } from 'react';

// XP per action
const XP_VIDEO = 10;
const XP_ATIVIDADE = 20;

// Level thresholds: [minLevel, maxLevel, name, minXP, maxXP]
const PHASES = [
  { name: 'Filhote',  minLevel: 1,  maxLevel: 5,  minXP: 0,    maxXP: 50   },
  { name: 'Jovem',    minLevel: 6,  maxLevel: 15, minXP: 50,   maxXP: 150  },
  { name: 'Adulto',   minLevel: 16, maxLevel: 30, minXP: 150,  maxXP: 300  },
  { name: 'Campeão',  minLevel: 31, maxLevel: 50, minXP: 300,  maxXP: 500  },
  { name: 'Lendário', minLevel: 51, maxLevel: 99, minXP: 500,  maxXP: 990  },
];

export function getLevel(xp) {
  // Each level requires 10 XP
  return Math.max(1, Math.floor(xp / 10) + 1);
}

export function getPhase(level) {
  return PHASES.find(p => level >= p.minLevel && level <= p.maxLevel) || PHASES[PHASES.length - 1];
}

export function getXPForNextLevel(level) {
  return level * 10;
}

export function useXP(progress) {
  return useMemo(() => {
    if (!progress || !progress.length) {
      return { xp: 0, level: 1, phase: PHASES[0], xpInLevel: 0, xpNeeded: 10, pct: 0 };
    }

    const totalXP = progress.reduce((sum, p) => {
      return sum + (p.section === 'atividade' ? XP_ATIVIDADE : XP_VIDEO);
    }, 0);

    const level = getLevel(totalXP);
    const phase = getPhase(level);
    const xpForThisLevel = (level - 1) * 10;
    const xpInLevel = totalXP - xpForThisLevel;
    const xpNeeded = 10;
    const pct = Math.min(100, Math.round((xpInLevel / xpNeeded) * 100));

    return { xp: totalXP, level, phase, xpInLevel, xpNeeded, pct };
  }, [progress]);
}
