import Link from 'next/link';
import styles from './Logo.module.css';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <Link href="/" className={`${styles.logo} ${size === 'sm' ? styles.sm : ''}`}>
      <span className={styles.mark} aria-hidden="true" />
      <span className={styles.word}>
        PRO LEAGUE <span className={styles.accent}>HUB</span>
      </span>
    </Link>
  );
}
