'use client';

import { copy } from '@/content/copy';
import type { BillingPeriod } from '@/content/pricing';
import styles from './BillingToggle.module.css';

const OPTIONS: ReadonlyArray<{ value: BillingPeriod; label: string; badge?: string }> = [
  { value: 'monthly', label: copy.pricing.monthly },
  { value: 'yearly', label: copy.pricing.yearly, badge: copy.pricing.yearlyBadge },
];

export function BillingToggle({ value, onChange }: { value: BillingPeriod; onChange: (next: BillingPeriod) => void }) {
  return (
    <div className={styles.toggle} role="radiogroup" aria-label={copy.pricing.billingLabel} data-value={value}>
      <span className={styles.thumb} aria-hidden="true" />
      {OPTIONS.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            className="sr-only"
            type="radio"
            name="billing-period"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span className={styles.label}>
            {option.label}
            {option.badge ? <em>{option.badge}</em> : null}
          </span>
        </label>
      ))}
    </div>
  );
}
