import { Button } from '@/components/ui/Button';
import { BrushStroke } from '@/components/ui/BrushStroke';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.section} id="top" data-screen-label="Hero">
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={`plh-container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>
            <span className={styles.kickerBar} />
            DIGIBALLERS · SEASON 03 · THE FINALS
          </div>
          <h1 className={styles.title}>
            WHERE LEGENDS
            <br />
            <span className={styles.titleOutline}>GO PRO</span>
          </h1>
          <p className={styles.lede}>
            Pro League Hub is the broadcast home of next-generation amateur sport. Live games,
            real stakes, championship-grade production — starting with DigiBallers.
          </p>
          <div className={styles.ctaRow}>
            <Button href="#featured-game" variant="primary">WATCH THE FINALS</Button>
            <Button href="#leagues" variant="outline">EXPLORE DIGIBALLERS</Button>
          </div>
          <div className={styles.liveRow}>
            <span className={styles.liveDot} />
            LIVE NOW — IRON TITANS VS VOLT CHARGERS · Q3
          </div>
        </div>

        <div className={styles.art}>
          <div className={`${styles.frame} plh-cut-corner-br`}>
            <div className={styles.frameGrid} aria-hidden="true" />
            <div className={styles.frameCaption}>
              <div className={styles.frameName}>JAYLEN OKAFOR</div>
              <div className={styles.frameMeta}>MVP RACE LEADER · APEX VIPERS #7</div>
            </div>
          </div>
          <div className={styles.floatStat}>
            <div className={styles.floatValue}>31.2</div>
            <div className={styles.floatLabel}>PPG · FINALS</div>
          </div>
          <BrushStroke variant="blob" className={styles.heroBlob} tone="brand" />
        </div>
      </div>
    </section>
  );
}
