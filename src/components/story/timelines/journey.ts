import { ANIM, sel } from '@/lib/anim';
import { DEMO_ADDRESS } from '@/content/demo';
import { gsap } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import type { StoryContext } from '../context';
import { buildDiscoverTimeline } from './discover';
import { buildHandoffTimeline } from './handoff';
import { CAPTION_HIDDEN, CAPTION_SHOWN, captionParts } from './helpers';

// The two story halves are self-contained 0–100 timelines squeezed into their
// slot with `timeScale`; the master only owns the hand-overs between them.
const SLOT = {
  discover: { at: 0, length: 50 },
  handoff: { at: 72, length: 28 },
} as const;

export function buildJourneyTimeline(story: StoryContext): gsap.core.Timeline {
  const { one, all } = story;

  const sceneAnalytics = one(ANIM.sceneAnalytics);
  const scenePricing = one(ANIM.scenePricing);
  const sceneMeter = one(ANIM.sceneMeter);

  const pricingCaption = captionParts(scenePricing.querySelector(sel(ANIM.caption)));
  const toggle = one(ANIM.pricingToggle);
  const cards = all(ANIM.pricingCard);
  const summary = one(ANIM.pricingSummary);

  gsap.set([scenePricing, sceneMeter], { autoAlpha: 0, y: 48, scale: 0.96, transformOrigin: '50% 50%' });
  gsap.set(pricingCaption, CAPTION_HIDDEN);
  gsap.set([toggle, summary], { autoAlpha: 0, y: 32 });
  gsap.set(cards, { autoAlpha: 0, y: 56, scale: 0.94 });

  const discover = buildDiscoverTimeline(story);
  const handoff = buildHandoffTimeline(story);

  const master = gsap.timeline({ defaults: { ease: 'none' } });

  master.add(discover.timeScale(100 / SLOT.discover.length), SLOT.discover.at);

  master
    .to(sceneAnalytics, { autoAlpha: 0, scale: 0.94, y: -44, duration: 7, ease: EASE.move }, 51)
    .to(scenePricing, { autoAlpha: 1, scale: 1, y: 0, duration: 8, ease: EASE.enter }, 54)
    .to(pricingCaption, { ...CAPTION_SHOWN, duration: 6, stagger: 1.2, ease: EASE.enter }, 56)
    .to(toggle, { autoAlpha: 1, y: 0, duration: 6, ease: EASE.enter }, 59)
    .to(cards, { autoAlpha: 1, y: 0, scale: 1, duration: 9, stagger: 1.3, ease: EASE.settle }, 60)
    .to(summary, { autoAlpha: 1, y: 0, duration: 7, ease: EASE.enter }, 65);

  master
    .to(scenePricing, { autoAlpha: 0, scale: 0.94, y: -44, duration: 6, ease: EASE.move }, 70)
    .to(sceneMeter, { autoAlpha: 1, scale: 1, y: 0, duration: 8, ease: EASE.enter }, 71);

  master.add(handoff.timeScale(100 / SLOT.handoff.length), SLOT.handoff.at);

  // Pad to exactly 100 so scroll progress maps 1:1 onto timeline position.
  master.set({}, {}, 100);

  return master;
}

export function showStaticJourney(story: StoryContext) {
  story.one(ANIM.addressInput).textContent = DEMO_ADDRESS.full;
}
