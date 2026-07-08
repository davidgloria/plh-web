import { TickerItem } from '@/data/demo/ticker';
import styles from './Ticker.module.css';

export function Ticker({ items }: { items: TickerItem[] }) {
  // Duplicate the list once so the CSS marquee (translateX -50%) loops seamlessly.
  const loop = [...items, ...items];

  return (
    <div className={styles.wrap} role="marquee" aria-label="Live scores and headlines">
      <div className={styles.track}>
        {loop.map((item, i) => (
          <span className={styles.item} key={i}>
            <span className={item.status === 'LIVE' ? styles.live : styles.text}>
              {item.text}
            </span>
            <span className={styles.sep}>{'///'}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
