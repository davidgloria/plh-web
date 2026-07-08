export interface StandingRow {
  rank: number;
  abbr: string;
  name: string;
  w: number;
  l: number;
  pct: string;
  streak: string;
  diff: string;
  colorFrom: string;
  colorTo: string;
  playoffLine?: boolean;
}

export const standings: StandingRow[] = [
  { rank: 1, abbr: 'APX', name: 'Apex Vipers', w: 14, l: 2, pct: '.875', streak: 'W6', diff: '+192', colorFrom: '#FF7A00', colorTo: '#E8623A', playoffLine: true },
  { rank: 2, abbr: 'NWL', name: 'Night Wolves', w: 12, l: 4, pct: '.750', streak: 'W2', diff: '+141', colorFrom: '#F6F3EE', colorTo: '#BDB8AE', playoffLine: true },
  { rank: 3, abbr: 'EMB', name: 'Ember Hawks', w: 11, l: 5, pct: '.688', streak: 'L1', diff: '+98', colorFrom: '#E8B44A', colorTo: '#FF8E1B', playoffLine: true },
  { rank: 4, abbr: 'IRN', name: 'Iron Titans', w: 9, l: 7, pct: '.563', streak: 'W1', diff: '+37', colorFrom: '#9AA0A6', colorTo: '#6B7075', playoffLine: true },
  { rank: 5, abbr: 'VLT', name: 'Volt Chargers', w: 8, l: 8, pct: '.500', streak: 'L2', diff: '-12', colorFrom: '#FF9A2E', colorTo: '#C96A12' },
  { rank: 6, abbr: 'CRW', name: 'Crown Kings', w: 6, l: 10, pct: '.375', streak: 'L4', diff: '-66', colorFrom: '#E8B44A', colorTo: '#A8791F' },
  { rank: 7, abbr: 'STM', name: 'Storm Foxes', w: 5, l: 11, pct: '.313', streak: 'W1', diff: '-104', colorFrom: '#D8D3C8', colorTo: '#8F8A80' },
  { rank: 8, abbr: 'ONX', name: 'Onyx Cobras', w: 3, l: 13, pct: '.188', streak: 'L5', diff: '-187', colorFrom: '#5C5C5C', colorTo: '#2E2E2E' },
];
