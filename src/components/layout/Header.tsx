import { TelegramLink } from '@/components/ui/TelegramLink';
import { Brand } from '@/components/ui/Brand';
import { copy } from '@/content/copy';
import styles from './Header.module.css';
import { StepLink } from './StepLink';

export function Header() {
  return (
    <header className={styles.header}>
      <Brand />

      <p className={styles.signal}>
        <span className={styles.dot} aria-hidden="true" />
        {copy.header.signal}
      </p>

      <nav className={styles.actions} aria-label={copy.header.navLabel}>
        <StepLink stepId="pricing" className={styles.link}>
          {copy.header.pricingLink}
        </StepLink>
        <TelegramLink payload="site_header" variant="dark">
          <span className={styles.ctaFull}>{copy.header.cta}</span>
          <span className={styles.ctaShort}>{copy.header.ctaShort}</span>
        </TelegramLink>
      </nav>
    </header>
  );
}
