'use client';

import { ArrowDown, ArrowRight, House, ShieldCheck } from 'lucide-react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { copy } from '@/content/copy';
import { DEMO_ADDRESS } from '@/content/demo';
import { JOURNEY_ID, stepById } from '@/content/steps';
import { ANIM, anim } from '@/lib/anim';
import { Scene, SceneCaption } from '../Scene';
import styles from './AddressScene.module.css';

export function AddressScene() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <Scene name={ANIM.sceneAddress} label={copy.address.title} initial>
      <SceneCaption as="h1" eyebrow={copy.address.eyebrow} title={copy.address.title} text={copy.address.text} />

      <div className={styles.wrap}>
        <div className={styles.halo} aria-hidden="true" {...anim(ANIM.addressHalo)} />

        <div className={styles.card}>
          <div className={styles.top}>
            <span className={styles.marker} aria-hidden="true">
              <House size={20} />
            </span>
            <span>{copy.address.cardLabel}</span>
            <span className={styles.secure}>
              <ShieldCheck size={15} aria-hidden="true" />
              {copy.address.secure}
            </span>
          </div>

          <div className={styles.box}>
            <span className={styles.pin} aria-hidden="true" />
            <div className={styles.field} role="group" aria-label={copy.address.inputLabel}>
              <span className={styles.typed} {...anim(ANIM.addressInput)} />
              <span className={styles.caret} aria-hidden="true" />
              <span className={styles.placeholder}>{DEMO_ADDRESS.placeholder}</span>
            </div>
            <button
              type="button"
              className={styles.next}
              aria-label={copy.address.next}
              onClick={() => scrollToSection(JOURNEY_ID, stepById('providers')?.focus)}
            >
              <ArrowRight size={22} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.footer}>
            <span>
              <i aria-hidden="true" />
              {DEMO_ADDRESS.district} · {DEMO_ADDRESS.postcode}
            </span>
            <span className={styles.coordinates}>{DEMO_ADDRESS.coordinates}</span>
          </div>
        </div>
      </div>

      <p className={styles.hint} {...anim(ANIM.scrollHint)}>
        <span className={styles.wheel} aria-hidden="true" />
        {copy.address.scrollHint}
        <ArrowDown size={16} aria-hidden="true" />
      </p>
    </Scene>
  );
}
