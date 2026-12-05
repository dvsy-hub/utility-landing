'use client';

import { Check } from 'lucide-react';
import { useId } from 'react';
import { copy } from '@/content/copy';
import { monthlyEquivalent, type BillingPeriod, type Plan } from '@/content/pricing';
import { formatUahRounded } from '@/lib/format';
import { AnimatedNumber } from './AnimatedNumber';
import styles from './PlanCard.module.css';

interface PlanCardProps {
  plan: Plan;
  period: BillingPeriod;
  selected: boolean;
  onSelect: () => void;
}

export function PlanCard({ plan, period, selected, onSelect }: PlanCardProps) {
  const id = useId();
  const price = monthlyEquivalent(plan, period);
  const showsDiscount = period === 'yearly' && plan.monthlyPrice > 0;

  return (
    <div className={styles.card} data-selected={selected} data-highlighted={plan.highlighted || undefined}>
      <input
        id={id}
        className={`sr-only ${styles.input}`}
        type="radio"
        name="plan"
        value={plan.id}
        checked={selected}
        onChange={onSelect}
        aria-describedby={`${id}-details`}
      />

      {plan.highlighted ? <span className={styles.badge}>{copy.pricing.popular}</span> : null}

      <div className={styles.top}>
        <label className={styles.name} htmlFor={id}>
          {plan.name}
        </label>
        <span className={styles.radio} aria-hidden="true">
          <Check size={14} strokeWidth={3} />
        </span>
      </div>
      <p className={styles.tagline}>{plan.tagline}</p>

      <div id={`${id}-details`}>
        <p className={styles.price}>
          <AnimatedNumber value={price} />
          <span className={styles.unit}>₴{price > 0 ? copy.pricing.perMonth : ''}</span>
          {showsDiscount ? (
            <s className={styles.old}>
              <span className="sr-only">{copy.pricing.withoutDiscount} </span>
              {formatUahRounded(plan.monthlyPrice)}
            </s>
          ) : null}
        </p>

        <ul className={styles.features}>
          {plan.features.map((feature) => (
            <li key={feature}>
              <span className={styles.tick} aria-hidden="true">
                <Check size={12} strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
