'use client';

import { useState } from 'react';
import { HomeIcon, LeaguesIcon, LiveIcon, StandingsIcon, NewsIcon } from '@/components/ui/icons';
import styles from './BottomTabBar.module.css';

const tabs = [
  { id: 'home', label: 'Home', href: '#top', Icon: HomeIcon },
  { id: 'leagues', label: 'Leagues', href: '#leagues', Icon: LeaguesIcon },
  { id: 'live', label: 'Live', href: '#featured-game', Icon: LiveIcon },
  { id: 'standings', label: 'Standings', href: '#standings', Icon: StandingsIcon },
  { id: 'news', label: 'News', href: '#news', Icon: NewsIcon },
];

export function BottomTabBar() {
  const [active, setActive] = useState('home');

  return (
    <nav className={styles.bar} aria-label="Primary">
      {tabs.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          className={styles.tab}
          onClick={() => setActive(id)}
          aria-current={active === id ? 'page' : undefined}
        >
          <Icon active={active === id} />
          <span className={active === id ? styles.labelActive : styles.label}>{label}</span>
        </a>
      ))}
    </nav>
  );
}
