'use client';

import { useEffect, useState } from 'react';
import { TeamBadge } from '@/components/ui/TeamBadge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { featuredGame } from '@/data/demo/featured';
import styles from './FeaturedGame.module.css';

function useCountdown(tipoffHour: number) {
  const [label, setLabel] = useState('— : — : —');

  useEffect(() => {
    const target = (() => {
      const d = new Date();
      d.setHours(tipoffHour, 0, 0, 0);
      if (d.getTime() < Date.now()) d.setDate(d.getDate() + 1);
      return d.getTime();
    })();
    const pad = (n: number) => String(n).padStart(2, '0');
    const tick = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setLabel(`${pad(Math.floor(s / 3600))} : ${pad(Math.floor((s % 3600) / 60))} : ${pad(s % 60)}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tipoffHour]);

  return label;
}

export function FeaturedGame() {
  const countdown = useCountdown(featuredGame.tipoffHour);
  const { home, away } = featuredGame;

  return (
    <section className={styles.section} id="featured-game" data-screen-label="Featured Game">
      <div className="plh-container">
        <SectionHeading eyebrow={featuredGame.tagline} title="FEATURED GAME" />

        <div className={`${styles.panel} plh-cut-corner-br`}>
          <div className={styles.grid}>
            <div className={styles.team}>
              <TeamBadge abbr={away.abbr} colorFrom={away.colorFrom} colorTo={away.colorTo} size="lg" />
              <div>
                <div className={styles.teamName}>{away.name}</div>
                <div className={styles.teamRecord}>{away.record}</div>
              </div>
            </div>

            <div className={styles.center}>
              <div className={styles.vs}>VS</div>
              <div className={styles.countdown}>{countdown}</div>
              <div className={styles.tipoff}>TIP-OFF · {String(featuredGame.tipoffHour % 12 || 12)}:00 {featuredGame.tipoffHour >= 12 ? 'PM' : 'AM'} ET</div>
            </div>

            <div className={`${styles.team} ${styles.teamRight}`}>
              <div className={styles.teamTextRight}>
                <div className={styles.teamName}>{home.name}</div>
                <div className={styles.teamRecord}>{home.record}</div>
              </div>
              <TeamBadge abbr={home.abbr} colorFrom={home.colorFrom} colorTo={home.colorTo} size="lg" />
            </div>
          </div>

          <div className={styles.footer}>
            <span className={styles.broadcast}>{featuredGame.broadcast}</span>
            <div className={styles.actions}>
              <Button href="#" variant="outline" size="sm">SET REMINDER</Button>
              <Button href="#" variant="primary" size="sm">GET TICKETS</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
