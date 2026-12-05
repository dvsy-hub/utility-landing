'use client';

import type { ReactNode } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { JOURNEY_ID, stepById } from '@/content/steps';

export function StepLink({ stepId, className, children }: { stepId: string; className?: string; children: ReactNode }) {
  const { scrollToSection } = useSmoothScroll();
  const step = stepById(stepId);

  return (
    <button type="button" className={className} onClick={() => scrollToSection(JOURNEY_ID, step?.focus ?? 0)}>
      {children}
    </button>
  );
}
