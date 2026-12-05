import { House } from 'lucide-react';
import { copy } from '@/content/copy';
import styles from './Brand.module.css';

export function Brand({ href = '#top', showPeriod = false }: { href?: string; showPeriod?: boolean }) {
  return (
    <a className={styles.brand} href={href} aria-label={`${copy.brand.name} — на початок`}>
      <span className={styles.mark} aria-hidden="true">
        <House size={16} strokeWidth={2.4} />
      </span>
      <span>{copy.brand.name}</span>
      {showPeriod ? <span className={styles.period}>.</span> : null}
    </a>
  );
}
