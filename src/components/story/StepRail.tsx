'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';
import { copy } from '@/content/copy';
import { STEPS, type Step } from '@/content/steps';
import type { StepStore } from './stepStore';
import styles from './StepRail.module.css';

const useStep = (store: StepStore) => useSyncExternalStore(store.subscribe, store.get, store.get);

export function StageMeta({ store, total }: { store: StepStore; total: number }) {
  const step = useStep(store);

  return (
    <div className={styles.meta}>
      <span className={styles.badge}>
        <i aria-hidden="true" />
        {copy.stage.demoBadge}
      </span>
      <p className={styles.counter} aria-live="polite">
        <span className={styles.counterLabel}>{copy.stage.stepLabel(step + 1, total)}</span>
        <span className={styles.counterName}>{STEPS[step].label}</span>
      </p>
    </div>
  );
}

export function StepRail({ store, onSelect }: { store: StepStore; onSelect: (step: Step) => void }) {
  const current = useStep(store);
  const style = { '--fill': current / (STEPS.length - 1) } as CSSProperties;

  return (
    <nav className={styles.rail} aria-label={copy.stage.railLabel} style={style}>
      <div className={styles.track} aria-hidden="true">
        <i />
      </div>
      <ol className={styles.items}>
        {STEPS.map((step, index) => {
          const state = index === current ? 'active' : index < current ? 'done' : 'pending';
          return (
            <li key={step.id} className={styles.item} data-state={state}>
              <button
                type="button"
                className={styles.button}
                onClick={() => onSelect(step)}
                aria-current={state === 'active' ? 'step' : undefined}
              >
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.label}>{step.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
