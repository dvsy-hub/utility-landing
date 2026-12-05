import { ArrowUpRight, Send } from 'lucide-react';
import { TelegramLink } from '@/components/ui/TelegramLink';
import { copy } from '@/content/copy';
import { ANIM, anim } from '@/lib/anim';
import { Scene } from '../Scene';
import styles from './FinalScene.module.css';

export function FinalScene() {
  return (
    <Scene name={ANIM.sceneFinal} label={copy.final.title}>
      {copy.final.chips.map((label, index) => (
        <span key={label} className={`${styles.chip} ${styles[`chip${index + 1}`]}`} aria-hidden="true" {...anim(ANIM.chip)}>
          {label}
        </span>
      ))}

      <div className={styles.card} {...anim(ANIM.finalCard)}>
        <div className={styles.orbit} aria-hidden="true" {...anim(ANIM.finalOrbit)}>
          <span className={`${styles.orbitDot} ${styles.dotA}`} />
          <span className={`${styles.orbitDot} ${styles.dotB}`} />
        </div>
        <span className={styles.symbol} aria-hidden="true" {...anim(ANIM.finalSymbol)}>
          <Send size={30} fill="currentColor" />
        </span>

        <p className={styles.eyebrow}>
          <i aria-hidden="true" />
          {copy.final.eyebrow}
        </p>
        <h2 className={styles.title}>
          {copy.final.title}
          <br />
          <em>{copy.final.titleAccent}</em>
        </h2>
        <p className={styles.text}>{copy.final.text}</p>

        <div className={styles.cta} {...anim(ANIM.finalCta)}>
          <TelegramLink payload="site_final" size="lg" trailingIcon={<ArrowUpRight size={20} aria-hidden="true" />}>
            {copy.final.cta}
            <small>{copy.final.ctaHint}</small>
          </TelegramLink>
        </div>
      </div>
    </Scene>
  );
}
