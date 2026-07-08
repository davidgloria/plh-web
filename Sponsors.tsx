import { sponsors } from '@/data/demo/featured';
import styles from './Sponsors.module.css';

export function Sponsors() {
  return (
    <section className={styles.section} data-screen-label="Sponsors">
      <div className={`plh-container ${styles.wrap}`}>
        <span className={styles.eyebrow}>OFFICIAL PARTNERS</span>
        <div className={styles.list}>
          {sponsors.map((s) => (
            <span className={styles.item} key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
