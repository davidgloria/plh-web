import { Logo } from '@/components/brand/Logo';
import styles from './Footer.module.css';

const columns = [
  { heading: 'LEAGUES', links: ['DigiBallers', 'BB Open'] },
  { heading: 'PLATFORM', links: ['Schedule', 'Standings', 'Tickets', 'Press'] },
  { heading: 'FOLLOW', links: ['YouTube ↗', 'Twitch ↗', 'Instagram ↗', 'TikTok ↗'] },
];

export function Footer() {
  return (
    <footer className={styles.footer} data-screen-label="Footer">
      <div className={`plh-container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Logo size="sm" />
          <p className={styles.tagline}>
            The broadcast home of next-generation amateur sport. Built for the game. Produced for
            television.
          </p>
        </div>
        {columns.map((col) => (
          <div className={styles.col} key={col.heading}>
            <span className={styles.colHeading}>{col.heading}</span>
            {col.links.map((l) => (
              <a href="#" className={styles.link} key={l}>{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.bottom}>
        <span className={styles.copy}>© 2026 PRO LEAGUE HUB. ALL RIGHTS RESERVED.</span>
        <span className={styles.tag}>BROADCAST-GRADE SPORTS ///</span>
      </div>
    </footer>
  );
}
