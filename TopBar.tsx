import { Logo } from '@/components/brand/Logo';
import { Ticker } from './Ticker';
import { tickerItems } from '@/data/demo/ticker';
import styles from './TopBar.module.css';

const navLinks = [
  { label: 'LEAGUES', href: '#leagues' },
  { label: 'GAMES', href: '#games' },
  { label: 'STANDINGS', href: '#standings' },
  { label: 'PLAYERS', href: '#players' },
  { label: 'NEWS', href: '#news' },
];

export function TopBar() {
  return (
    <div className={styles.sticky}>
      <Ticker items={tickerItems} />
      <nav className={styles.nav}>
        <Logo size="sm" />
        <div className={styles.links}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="#featured-game" className={styles.watch}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.watchLabelFull}>WATCH LIVE</span>
          <span className={styles.watchLabelShort}>LIVE</span>
        </a>
      </nav>
    </div>
  );
}
