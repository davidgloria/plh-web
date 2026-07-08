import { SectionHeading } from '@/components/ui/SectionHeading';
import { TeamBadge } from '@/components/ui/TeamBadge';
import { fixtures } from '@/data/demo/fixtures';
import styles from './UpcomingGames.module.css';

export function UpcomingGames() {
  return (
    <section className={styles.section} id="games" data-screen-label="Upcoming Games">
      <div className="plh-container">
        <SectionHeading
          eyebrow="THE ROAD TO THE TROPHY"
          title="UPCOMING GAMES"
          action={{ label: 'FULL SCHEDULE', href: '#' }}
        />
        <div className={styles.grid}>
          {fixtures.map((g, i) => (
            <div className={styles.card} key={i}>
              <div className={styles.topBar} />
              <div className={styles.cardHead}>
                <span className={styles.date}>{g.date}</span>
                <span className={styles.tag}>{g.tag}</span>
              </div>
              <div className={styles.teams}>
                <div className={styles.teamRow}>
                  <TeamBadge abbr={g.away.abbr} colorFrom="#FF7A00" colorTo="#E8623A" size="sm" />
                  <span className={styles.teamName}>{g.away.name}</span>
                </div>
                <div className={styles.teamRow}>
                  <TeamBadge abbr={g.home.abbr} colorFrom="#3A3A3A" colorTo="#181818" size="sm" />
                  <span className={styles.teamName}>{g.home.name}</span>
                </div>
              </div>
              <div className={styles.footer}>
                <span className={styles.time}>{g.time}</span>
                <span className={styles.venue}>{g.venue}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
