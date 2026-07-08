export interface LeaderRow {
  statKey: string;   // matches a SportConfig.leaderStats[].key
  value: string;
  leader: string;
  team: string;
  runnerUps: { name: string; value: string }[];
}

export const leaders: LeaderRow[] = [
  {
    statKey: 'ppg',
    value: '31.2',
    leader: 'Jaylen Okafor',
    team: 'Apex Vipers · #7',
    runnerUps: [
      { name: 'D. Cole', value: '28.4' },
      { name: 'M. Reed', value: '26.9' },
    ],
  },
  {
    statKey: 'apg',
    value: '11.8',
    leader: 'Tobias Grant',
    team: 'Night Wolves · #11',
    runnerUps: [
      { name: 'K. Mensah', value: '9.6' },
      { name: 'R. Vance', value: '8.8' },
    ],
  },
  {
    statKey: 'rpg',
    value: '14.6',
    leader: 'Kofi Mensah',
    team: 'Iron Titans · #34',
    runnerUps: [
      { name: 'J. Okafor', value: '11.2' },
      { name: 'A. Baptiste', value: '10.7' },
    ],
  },
];
