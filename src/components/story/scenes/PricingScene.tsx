'use client';

import { useState } from 'react';
import { BillingToggle } from '@/components/pricing/BillingToggle';
import { PlanCard } from '@/components/pricing/PlanCard';
import { TelegramLink } from '@/components/ui/TelegramLink';
import { copy } from '@/content/copy';
import { DEFAULT_PLAN, monthlyEquivalent, PLANS, planPayload, yearlyTotal, type BillingPeriod, type PlanId } from '@/content/pricing';
import { ANIM, anim } from '@/lib/anim';
import { formatUahRounded } from '@/lib/format';
import { Scene, SceneCaption } from '../Scene';
import styles from './PricingScene.module.css';

export function PricingScene() {
  const [period, setPeriod] = useState<BillingPeriod>('yearly');
  const [planId, setPlanId] = useState<PlanId>(DEFAULT_PLAN);

  const plan = PLANS.find((item) => item.id === planId) ?? PLANS[0];
  const price = monthlyEquivalent(plan, period);
  const isFree = price === 0;

  const priceLabel = isFree ? copy.pricing.free : `${formatUahRounded(price)}${copy.pricing.perMonth}`;
  const billingNote = isFree
    ? copy.pricing.freeNote
    : period === 'yearly'
      ? copy.pricing.billedYearly(formatUahRounded(yearlyTotal(plan)))
      : copy.pricing.billedMonthly;

  return (
    <Scene name={ANIM.scenePricing} label={copy.pricing.title}>
      <SceneCaption compact eyebrow={copy.pricing.eyebrow} title={copy.pricing.title} text={copy.pricing.text} />

      <div className={styles.toggle} {...anim(ANIM.pricingToggle)}>
        <BillingToggle value={period} onChange={setPeriod} />
      </div>

      <fieldset className={styles.plans}>
        <legend className="sr-only">{copy.pricing.planGroupLabel}</legend>
        {PLANS.map((item) => (
          <div key={item.id} className={styles.slot} {...anim(ANIM.pricingCard)}>
            <PlanCard plan={item} period={period} selected={item.id === planId} onSelect={() => setPlanId(item.id)} />
          </div>
        ))}
      </fieldset>

      <div className={styles.summary} {...anim(ANIM.pricingSummary)}>
        <div className={styles.choice} aria-live="polite">
          <small>{copy.pricing.summaryLabel}</small>
          <b>{copy.pricing.summaryPlan(plan.name, priceLabel)}</b>
          <span>{billingNote}</span>
        </div>
        <TelegramLink payload={planPayload(plan.id, period)} size="lg">
          {isFree ? copy.pricing.ctaFree : copy.pricing.cta}
        </TelegramLink>
      </div>
    </Scene>
  );
}
