import { SectionHeading } from '@/components/ui/SectionHeading';
import { TeamBadge } from '@/components/ui/TeamBadge';
import { standings } from '@/data/demo/standings';
import styles from './Standings.module.css';

export function Standings() {
  return (
    <section className={styles.section} id="standings" data-screen-label="Standings">
      <div className="plh-container">
        <SectionHeading eyebrow="DIGIBALLERS · REGULAR SEASON" title="STANDINGS" />
        <div className={styles.tableWrap}>
          <div className={styles.headRow}>
            <span>RK</span>
            <span>TEAM</span>
            <span className={styles.center}>W–L</span>
            <span className={`${styles.center} ${styles.hideSm}`}>PCT</span>
            <span className={`${styles.center} ${styles.hideSm}`}>STRK</span>
            <span className={styles.right}>+/−</span>
          </div>
          {standings.map((t) => (
            <div className={`${styles.row} ${t.playoffLine ? styles.playoff : ''}`} key={t.abbr}>
              <span
                className={styles.rank}
                style={{ color: t.rank === 1 ? 'var(--gold)' : undefined }}
              >
                {String(t.rank).padStart(2, '0')}
              </span>
              <span className={styles.teamCell}>
                <TeamBadge abbr={t.abbr} colorFrom={t.colorFrom} colorTo={t.colorTo} size="sm" />
                <span className={styles.teamName}>{t.name}</span>
              </span>
              <span className={styles.center}>
                {t.w}–{t.l}
              </span>
              <span className={`${styles.center} ${styles.hideSm} ${styles.dim}`}>{t.pct}</span>
              <span className={`${styles.center} ${styles.hideSm}`} style={{ color: t.streak.startsWith('W') ? 'var(--orange)' : 'rgba(246,243,238,.45)' }}>
                {t.streak}
              </span>
              <span className={styles.right} style={{ color: t.diff.startsWith('+') ? 'var(--gold)' : 'rgba(246,243,238,.4)' }}>
                {t.diff}
              </span>
            </div>
          ))}
        </div>
        <div className={styles.legend}>TOP 4 QUALIFY FOR PLAYOFFS</div>
      </div>
    </section>
  );
}
