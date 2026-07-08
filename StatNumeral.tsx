'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatNumeral.module.css';

interface StatNumeralProps {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  gold?: boolean;
}

export function StatNumeral({ value, decimals = 0, suffix = '', label, gold }: StatNumeralProps) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || done.current) return;
          done.current = true;
          const t0 = performance.now();
          const duration = 1400;
          const step = (t: number) => {
            const p = Math.min(1, (t - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(value * eased);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div className={styles.cell} ref={ref}>
      <div className={`${styles.value} ${gold ? styles.gold : ''}`}>
        {display.toFixed(decimals)}
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
