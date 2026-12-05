import { Fragment } from 'react';
import { Brand } from '@/components/ui/Brand';
import { copy } from '@/content/copy';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Brand showPeriod />
      <p className={styles.tagline}>{copy.brand.tagline}</p>
      <div className={styles.meta}>
        <small>{copy.footer.copyright(new Date().getFullYear())}</small>
        <small>{copy.footer.demoNote}</small>
        <small>
          {copy.footer.fontsLabel}{' '}
          {copy.footer.fontCredits.map(({ name, href, license }, index) => (
            <Fragment key={name}>
              {index > 0 ? ', ' : null}
              <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
                {name}
              </a>{' '}
              ({license})
            </Fragment>
          ))}
        </small>
      </div>
    </footer>
  );
}
