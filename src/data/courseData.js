import { modules1to2 } from './modules1to2.js';
import { modules3to5 } from './modules3to5.js';
import { detailedAudio1to8 } from './detailedAudio1to8.js';
import { detailedAudio9to17 } from './detailedAudio9to17.js';

const DETAILED_TELUGU_AUDIO = {
  ...detailedAudio1to8,
  ...detailedAudio9to17,
};

export const MODULES = [...modules1to2, ...modules3to5].map((m) => ({
  ...m,
  units: m.units.map((u) => ({
    ...u,
    audioTe: DETAILED_TELUGU_AUDIO[u.id] || u.audioTe,
  })),
}));

export const ALL_UNITS = MODULES.flatMap((m, mIdx) =>
  m.units.map((u, uIdx) => ({
    ...u,
    moduleId: m.id,
    moduleIndex: mIdx,
    unitIndexInModule: uIdx,
    moduleTitleTe: m.titleTe,
    moduleTitleEn: m.titleEn,
  }))
);

export const TOTAL_UNITS = ALL_UNITS.length;
