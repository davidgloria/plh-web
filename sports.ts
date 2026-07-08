/**
 * Sport-agnostic render config.
 *
 * PLH non-negotiable: adding a sport means adding an entry here (+ data),
 * never new component code. Every component that displays a stat, a score,
 * or a leaderboard reads its shape from here instead of assuming basketball.
 */

export type RenderFamily = 'box_score' | 'match_record';

export interface StatDef {
  key: string;      // e.g. 'ppg'
  label: string;     // e.g. 'PPG'
  fullLabel: string; // e.g. 'POINTS PER GAME'
}

export interface SportConfig {
  id: string;                 // e.g. 'basketball'
  label: string;               // display name
  renderFamily: RenderFamily;  // how games/results are shaped
  leaderStats: StatDef[];      // stat leaders shown on league/home pages
  boxScoreStats?: StatDef[];   // per-player line (box_score family only)
}

export const sports: Record<string, SportConfig> = {
  basketball: {
    id: 'basketball',
    label: 'Basketball',
    renderFamily: 'box_score',
    leaderStats: [
      { key: 'ppg', label: 'PPG', fullLabel: 'POINTS PER GAME' },
      { key: 'apg', label: 'APG', fullLabel: 'ASSISTS PER GAME' },
      { key: 'rpg', label: 'RPG', fullLabel: 'REBOUNDS PER GAME' },
    ],
    boxScoreStats: [
      { key: 'pts', label: 'PTS', fullLabel: 'POINTS' },
      { key: 'reb', label: 'REB', fullLabel: 'REBOUNDS' },
      { key: 'ast', label: 'AST', fullLabel: 'ASSISTS' },
      { key: 'stl', label: 'STL', fullLabel: 'STEALS' },
    ],
  },
  pickleball: {
    id: 'pickleball',
    label: 'Pickleball',
    renderFamily: 'match_record',
    leaderStats: [
      { key: 'win_pct', label: 'WIN%', fullLabel: 'WIN PERCENTAGE' },
      { key: 'games_won', label: 'GW', fullLabel: 'GAMES WON' },
      { key: 'point_diff', label: '+/-', fullLabel: 'POINT DIFFERENTIAL' },
    ],
  },
};

export function getSport(id: string): SportConfig {
  const s = sports[id];
  if (!s) throw new Error(`Unknown sport id "${id}" — add it to config/sports.ts`);
  return s;
}
