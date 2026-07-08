import { StatNumeral } from '@/components/ui/StatNumeral';
import { platformStats } from '@/data/demo/featured';
import styles from './Stats.module.css';

export function Stats() {
  return (
    <section className={styles.section} data-screen-label="Statistics">
      <div className={`plh-container ${styles.grid}`}>
        {platformStats.map((s) => (
          <div className={styles.cell} key={s.label}>
            <StatNumeral value={s.value} decimals={s.decimals} suffix={s.suffix} label={s.label} gold={s.gold} />
          </div>
        ))}
      </div>
    </section>
  );
}
