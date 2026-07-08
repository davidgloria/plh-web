import { SectionHeading } from '@/components/ui/SectionHeading';
import { newsLead, newsSide } from '@/data/demo/featured';
import styles from './News.module.css';

export function News() {
  return (
    <section className={styles.section} id="news" data-screen-label="League News">
      <div className="plh-container">
        <SectionHeading eyebrow="FROM THE DESK" title="LEAGUE NEWS" action={{ label: 'ALL STORIES', href: '#' }} />
        <div className={styles.grid}>
          <a href="#" className={styles.lead}>
            <div className={styles.leadArt} aria-hidden="true" />
            <div className={styles.leadOverlay}>
              <span className={styles.leadTag}>{newsLead.tag}</span>
              <div className={styles.leadTitle}>{newsLead.title}</div>
              <div className={styles.leadMeta}>{newsLead.meta}</div>
            </div>
          </a>
          <div className={styles.sideList}>
            {newsSide.map((n) => (
              <a href="#" className={styles.sideCard} key={n.title}>
                <div className={styles.sideArt} aria-hidden="true" />
                <div className={styles.sideText}>
                  <span className={styles.sideTag}>{n.tag}</span>
                  <span className={styles.sideTitle}>{n.title}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
