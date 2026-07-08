import styles from './BrushStroke.module.css';

type BrushVariant = 'underline' | 'divider' | 'blob' | 'tick';

interface BrushStrokeProps {
  variant?: BrushVariant;
  className?: string;
  /** 'brand' = orange→gold gradient, 'cream' = subtle on light sections */
  tone?: 'brand' | 'cream';
}

/**
 * Hand-drawn organic paint-stroke accents, inline SVG only (no raster assets,
 * no emoji — matches PLH's icon rule). Each variant is a distinct torn/tapered
 * stroke shape; color comes from the gradient defs so every instance shares
 * one visual language.
 */
export function BrushStroke({ variant = 'underline', className, tone = 'brand' }: BrushStrokeProps) {
  const gradId = `plh-brush-${tone}`;

  const gradientDef = (
    <defs>
      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="60%">
        {tone === 'brand' ? (
          <>
            <stop offset="0%" stopColor="var(--orange)" />
            <stop offset="100%" stopColor="var(--gold)" />
          </>
        ) : (
          <>
            <stop offset="0%" stopColor="var(--cream)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--cream)" stopOpacity="0.15" />
          </>
        )}
      </linearGradient>
    </defs>
  );

  if (variant === 'underline') {
    return (
      <svg
        className={`${styles.brush} ${className ?? ''}`}
        viewBox="0 0 220 26"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {gradientDef}
        <path
          d="M2 18 C 34 9, 58 22, 92 13 C 126 5, 152 20, 186 11 C 200 8, 210 12, 218 9
             C 210 17, 198 21, 178 19 C 146 24, 118 12, 88 20 C 58 27, 30 19, 6 24 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    );
  }

  if (variant === 'divider') {
    return (
      <svg
        className={`${styles.brush} ${className ?? ''}`}
        viewBox="0 0 600 20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {gradientDef}
        <path
          d="M0 12 C 60 4, 120 17, 190 9 C 260 2, 320 16, 400 8
             C 460 3, 520 14, 600 7 L 600 13 C 520 20, 460 9, 400 14
             C 320 22, 260 8, 190 15 C 120 23, 60 10, 0 18 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    );
  }

  if (variant === 'tick') {
    return (
      <svg
        className={`${styles.brush} ${className ?? ''}`}
        viewBox="0 0 40 14"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {gradientDef}
        <path
          d="M1 9 C 8 3, 16 11, 24 5 C 30 1, 35 6, 39 4
             C 34 11, 27 13, 20 9 C 13 15, 6 13, 1 9 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    );
  }

  // 'blob' — soft ambient wash used behind hero/large numerals
  return (
    <svg
      className={`${styles.brush} ${className ?? ''}`}
      viewBox="0 0 300 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {gradientDef}
      <path
        d="M20 120 C 10 70, 60 20, 120 30 C 170 10, 240 30, 270 80
           C 300 120, 270 160, 210 170 C 160 190, 90 185, 50 160
           C 15 150, 25 140, 20 120 Z"
        fill={`url(#${gradId})`}
        opacity="0.9"
      />
    </svg>
  );
}
