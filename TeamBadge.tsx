import styles from './TeamBadge.module.css';

interface TeamBadgeProps {
  abbr: string;
  colorFrom: string;
  colorTo: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TeamBadge({ abbr, colorFrom, colorTo, size = 'md' }: TeamBadgeProps) {
  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      style={{ background: `linear-gradient(135deg, ${colorFrom}, ${colorTo})` }}
    >
      {abbr}
    </span>
  );
}
