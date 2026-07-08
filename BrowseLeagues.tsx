import { SectionHeading } from '@/components/ui/SectionHeading';
import { leagues } from '@/config/leagues';
import { getSport } from '@/config/sports';
import styles from './BrowseLeagues.module.css';

export function BrowseLeagues() {
  return (
    <section className={styles.section} data-screen-label="Browse Leagues">
      <div className="plh-container">
        <SectionHeading eyebrow="THE PLATFORM IS GROWING" title="BROWSE LEAGUES" />
        <div className={styles.grid}>
          {leagues.map((l) => {
            const sport = getSport(l.sportId);
            return (
              <a href={`/leagues/${l.slug}`} className={styles.card} key={l.id}>
                <div
                  className={styles.art}
                  style={{ background: `linear-gradient(160deg, ${l.color}, #0e0e0e)` }}
                >
                  {l.status === 'live' && (
                    <span className={styles.liveBadge}>
                      <span className={styles.liveDot} /> LIVE NOW
                    </span>
                  )}
                  {l.status === 'upcoming' && <span className={styles.soonBadge}>COMING SOON</span>}
                </div>
                <div className={styles.body}>
                  <div className={styles.name}>{l.name}</div>
                  <div className={styles.meta}>{sport.label.toUpperCase()} · {l.tagline}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
