export interface TickerItem {
  status: 'FINAL' | 'LIVE' | 'UPCOMING' | 'HEADLINE';
  text: string;
}

export const tickerItems: TickerItem[] = [
  { status: 'FINAL', text: 'FINAL · APX 98 — NWL 94' },
  { status: 'FINAL', text: 'FINAL · EMB 112 — CRW 107' },
  { status: 'LIVE', text: 'LIVE · IRN 54 — VLT 51 · Q3' },
  { status: 'UPCOMING', text: 'TONIGHT · APX VS NWL · FINALS G4 · 8:00 PM ET' },
  { status: 'HEADLINE', text: 'MVP RACE · J. OKAFOR 31.2 PPG' },
];
