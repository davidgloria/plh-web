export interface Fixture {
  date: string;
  tag: string;
  home: { abbr: string; name: string };
  away: { abbr: string; name: string };
  time: string;
  venue: string;
}

export const fixtures: Fixture[] = [
  { date: 'THU · JUL 09', tag: 'FINALS G4', home: { abbr: 'APX', name: 'Apex Vipers' }, away: { abbr: 'NWL', name: 'Night Wolves' }, time: '8:00 PM ET', venue: 'APEX ARENA' },
  { date: 'SAT · JUL 11', tag: 'FINALS G5', home: { abbr: 'NWL', name: 'Night Wolves' }, away: { abbr: 'APX', name: 'Apex Vipers' }, time: '7:30 PM ET', venue: 'DEN COLISEUM' },
  { date: 'SUN · JUL 12', tag: '3RD PLACE', home: { abbr: 'EMB', name: 'Ember Hawks' }, away: { abbr: 'IRN', name: 'Iron Titans' }, time: '6:00 PM ET', venue: 'FORGE HALL' },
  { date: 'TUE · JUL 14', tag: 'FINALS G6*', home: { abbr: 'APX', name: 'Apex Vipers' }, away: { abbr: 'NWL', name: 'Night Wolves' }, time: '8:00 PM ET', venue: 'APEX ARENA' },
  { date: 'THU · JUL 16', tag: 'FINALS G7*', home: { abbr: 'NWL', name: 'Night Wolves' }, away: { abbr: 'APX', name: 'Apex Vipers' }, time: '8:00 PM ET', venue: 'DEN COLISEUM' },
];
