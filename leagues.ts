export interface LeagueConfig {
  id: string;           // e.g. 'PLHLeague001'
  slug: string;          // e.g. 'digiballers'
  name: string;           // display name
  sportId: string;        // key into config/sports.ts
  color: string;           // brand color for this league
  status: 'live' | 'upcoming' | 'complete';
  tagline?: string;
}

export const leagues: LeagueConfig[] = [
  {
    id: 'PLHLeague001',
    slug: 'digiballers',
    name: 'DigiBallers',
    sportId: 'basketball',
    color: '#1E3A8A',
    status: 'live',
    tagline: 'Eight franchises. One trophy.',
  },
  {
    id: 'PLHLeague002',
    slug: 'bb-open',
    name: 'BB Open',
    sportId: 'pickleball',
    color: '#16A34A',
    status: 'complete',
    tagline: 'Singles & Doubles · Season 1',
  },
];

export function getLeague(slug: string): LeagueConfig | undefined {
  return leagues.find((l) => l.slug === slug);
}
