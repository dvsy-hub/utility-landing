'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { copy } from '@/content/copy';
import { JOURNEY_ID, STEPS, stepIndexAt } from '@/content/steps';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MEDIA, SCRUB } from '@/lib/motion';
import { createStoryContext } from './context';
import styles from './JourneyStage.module.css';
import { StageMeta, StepRail } from './StepRail';
import { createStepStore } from './stepStore';
import { buildJourneyTimeline, showStaticJourney } from './timelines/journey';

const RUNWAY_VH = { desktop: 1500, mobile: 1300 };

/**
 * A tall scroll runway with one sticky stage. A scrubbed GSAP timeline drives
 * every scene while the runway scrolls past.
 */
export function JourneyStage({ children }: { children: ReactNode }) {
  const runwayRef = useRef<HTMLElement>(null);
  const [store] = useState(() => createStepStore(0));
  const { scrollToSection } = useSmoothScroll();

  useGSAP(
    () => {
      const runway = runwayRef.current;
      if (!runway) return;

      const mm = gsap.matchMedia();

      mm.add({ motion: MEDIA.motion, mobile: MEDIA.mobile }, (context) => {
        const { motion, mobile } = context.conditions as { motion: boolean; mobile: boolean };
        if (!motion) return;

        ScrollTrigger.create({
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: SCRUB,
          animation: buildJourneyTimeline(createStoryContext(runway, mobile)),
          invalidateOnRefresh: true,
          onUpdate: (self) => store.set(stepIndexAt(self.progress)),
          onRefresh: (self) => store.set(stepIndexAt(self.progress)),
        });
      });

      mm.add(MEDIA.reduced, () => showStaticJourney(createStoryContext(runway, false)));

      // Web fonts change text metrics; re-measure once they have loaded.
      let disposed = false;
      document.fonts?.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });

      return () => {
        disposed = true;
        mm.revert();
      };
    },
    { scope: runwayRef, dependencies: [store] },
  );

  const style = {
    '--runway-desktop': `${RUNWAY_VH.desktop}vh`,
    '--runway-mobile': `${RUNWAY_VH.mobile}vh`,
  } as CSSProperties;

  return (
    <section id={JOURNEY_ID} ref={runwayRef} className={styles.runway} style={style} aria-label={copy.stage.journeyLabel}>
      <div className={styles.stage}>
        <div className={styles.grid} aria-hidden="true" />
        <StageMeta store={store} total={STEPS.length} />
        <div className={styles.viewport}>{children}</div>
        <StepRail store={store} onSelect={(step) => scrollToSection(JOURNEY_ID, step.focus)} />
      </div>
    </section>
  );
}
