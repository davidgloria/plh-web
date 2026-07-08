import { Button } from '@/components/ui/Button';
import { BrushStroke } from '@/components/ui/BrushStroke';
import styles from './LeagueSpotlight.module.css';

const spotlightStats = [
  { value: '08', label: 'FRANCHISES' },
  { value: '96', label: 'PRO PLAYERS' },
  { value: '128', label: 'GAMES A SEASON' },
];

export function LeagueSpotlight() {
  return (
    <section className={styles.section} id="leagues" data-screen-label="Featured League">
      <div className="plh-container">
        <div className={styles.panel}>
          <BrushStroke variant="blob" tone="cream" className={styles.wash} />
          <div className={styles.grid}>
            <div>
              <div className={styles.kicker}>
                <span className={styles.kickerBar} />
                FEATURED LEAGUE · SEASON 03
              </div>
              <div className={styles.title}>
                DIGI
                <br />
                BALLERS
              </div>
              <p className={styles.lede}>
                Eight franchises. One trophy. The flagship basketball league of Pro League Hub —
                broadcast live every week with full championship production.
              </p>
              <Button href="#" variant="dark">ENTER THE LEAGUE »</Button>
            </div>
            <div className={styles.stats}>
              {spotlightStats.map((s) => (
                <div className={styles.statRow} key={s.label}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
