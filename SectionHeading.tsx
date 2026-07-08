import { BrushStroke } from './BrushStroke';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, action, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={`${styles.wrap} ${align === 'center' ? styles.center : ''}`}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.title}>{title}</h2>
        <BrushStroke variant="underline" className={styles.underline} />
      </div>
      {action && (
        <a href={action.href} className={styles.action}>
          {action.label} »
        </a>
      )}
    </div>
  );
}
