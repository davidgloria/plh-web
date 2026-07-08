import { SectionHeading } from '@/components/ui/SectionHeading';
import { getSport } from '@/config/sports';
import { leaders } from '@/data/demo/leaders';
import styles from './TopPlayers.module.css';

const accents = ['var(--orange)', 'var(--gold)', 'var(--cream)'];

export function TopPlayers({ sportId = 'basketball' }: { sportId?: string }) {
  const sport = getSport(sportId);

  return (
    <section className={styles.section} id="players" data-screen-label="Top Players">
      <div className="plh-container">
        <SectionHeading
          eyebrow={`STAT LEADERS · ${sport.label.toUpperCase()}`}
          title="TOP PLAYERS"
          action={{ label: 'ALL LEADERS', href: '#' }}
        />
        <div className={styles.grid}>
          {sport.leaderStats.map((stat, i) => {
            const row = leaders.find((l) => l.statKey === stat.key);
            if (!row) return null;
            const accent = accents[i % accents.length];
            return (
              <div className={styles.card} key={stat.key}>
                <div className={styles.topBar} style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
                <div className={styles.cat} style={{ color: accent }}>{stat.fullLabel}</div>
                <div className={styles.valueRow}>
                  <span className={styles.value}>{row.value}</span>
                  <span className={styles.unit}>{stat.label}</span>
                </div>
                <div className={styles.leaderBlock}>
                  <div className={styles.leaderName}>{row.leader}</div>
                  <div className={styles.leaderTeam} style={{ color: accent }}>{row.team}</div>
                </div>
                {row.runnerUps.map((r, idx) => (
                  <div className={styles.runnerUp} key={r.name}>
                    <span>{String(idx + 2).padStart(2, '0')} · {r.name}</span>
                    <span className={styles.runnerUpValue}>{r.value}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
