import styles from './Button.module.css';

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'dark';
  size?: 'sm' | 'md';
}

export function Button({ href, children, variant = 'primary', size = 'md' }: ButtonProps) {
  return (
    <a href={href} className={`${styles.btn} ${styles[variant]} ${styles[size]}`}>
      {children}
    </a>
  );
}
