import { DEMO_ADDRESS } from '@/content/demo';
import { ANIM, sel } from '@/lib/anim';
import { vectorBetween } from '@/lib/dom';
import { gsap } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import type { StoryContext } from '../context';
import { getChartController } from '../chartController';
import { addCountUp, CAPTION_HIDDEN, CAPTION_SHOWN, captionParts } from './helpers';

export function buildDiscoverTimeline(story: StoryContext): gsap.core.Timeline {
  const { one, all } = story;

  const chart = getChartController(one(ANIM.chart));

  const sceneAddress = one(ANIM.sceneAddress);
  const sceneProviders = one(ANIM.sceneProviders);
  const sceneAnalytics = one(ANIM.sceneAnalytics);

  const input = one(ANIM.addressInput);
  const halo = one(ANIM.addressHalo);
  const hint = one(ANIM.scrollHint);

  const captionProviders = captionParts(one(ANIM.captionProviders));
  const captionBills = captionParts(one(ANIM.captionBills));
  const captionAnalytics = captionParts(sceneAnalytics.querySelector(sel(ANIM.caption)));

  const hub = one(ANIM.hub);
  const board = hub.parentElement as HTMLElement;
  const cards = all(ANIM.card);
  const checks = all(ANIM.cardCheck);
  const amounts = all(ANIM.cardAmount);
  const metas = all(ANIM.cardMeta);
  const total = one(ANIM.total);
  const totalValue = one(ANIM.totalValue);

  const analyticsWindow = one(ANIM.analyticsWindow);
  const counts = all(ANIM.count);
  const spark = one(ANIM.spark);
  const bars = all(ANIM.bar);
  const insight = one(ANIM.insight);

  const toHub = (card: HTMLElement) => vectorBetween(card, hub, board);

  input.textContent = '';
  gsap.set([sceneProviders, sceneAnalytics], { autoAlpha: 0, y: 48, scale: 0.96, transformOrigin: '50% 50%' });
  gsap.set([...captionProviders, ...captionBills, ...captionAnalytics], CAPTION_HIDDEN);
  gsap.set(halo, { scale: 0.88, autoAlpha: 0.35 });
  gsap.set(hub, { autoAlpha: 0, scale: 0.6 });
  gsap.set(cards, { autoAlpha: 0 });
  gsap.set([...amounts, ...metas], { autoAlpha: 0, y: 10 });
  gsap.set(total, { autoAlpha: 0, y: 24, scale: 0.9 });
  gsap.set(analyticsWindow, { autoAlpha: 0, y: 56, scale: 0.94 });
  gsap.set(spark, { clipPath: 'inset(0% 100% 0% 0%)' });
  gsap.set(bars, { scaleX: 0 });
  gsap.set(insight, { autoAlpha: 0, y: 22 });
  chart?.setProgress(0);

  const timeline = gsap.timeline({ defaults: { ease: 'none' } });

  const typing = { characters: 0 };
  const address = DEMO_ADDRESS.full;

  timeline
    .to(hint, { autoAlpha: 0, y: -14, duration: 4, ease: EASE.move }, 1)
    .to(
      typing,
      {
        characters: address.length,
        duration: 14,
        ease: 'power1.inOut',
        onUpdate: () => {
          input.textContent = address.slice(0, Math.round(typing.characters));
        },
      },
      3,
    )
    .to(halo, { scale: 1.2, autoAlpha: 0.95, duration: 14, ease: EASE.breathe }, 3);

  timeline
    .to(sceneAddress, { autoAlpha: 0, scale: 0.94, y: -56, duration: 9, ease: EASE.move }, 18)
    .to(sceneProviders, { autoAlpha: 1, scale: 1, y: 0, duration: 10, ease: EASE.enter }, 22)
    .to(captionProviders, { ...CAPTION_SHOWN, duration: 6, stagger: 1.2, ease: EASE.enter }, 25)
    .to(hub, { autoAlpha: 1, scale: 1, duration: 7, ease: EASE.pop }, 25)
    .fromTo(
      cards,
      {
        autoAlpha: 0,
        scale: 0.3,
        rotation: (index: number) => (index % 2 === 0 ? -7 : 7),
        x: (_index: number, card: HTMLElement) => toHub(card).x,
        y: (_index: number, card: HTMLElement) => toHub(card).y,
      },
      { autoAlpha: 1, scale: 1, rotation: 0, x: 0, y: 0, duration: 10, stagger: 1.2, ease: EASE.enter, immediateRender: false },
      32,
    );

  timeline
    .to(captionProviders, { autoAlpha: 0, y: -16, duration: 4, stagger: 0.6, ease: EASE.move }, 46)
    .to(captionBills, { ...CAPTION_SHOWN, duration: 6, stagger: 1.2, ease: EASE.enter }, 48)
    .to(checks, { autoAlpha: 0, scale: 0.5, duration: 5, stagger: 1, ease: EASE.move }, 48)
    .to(amounts, { autoAlpha: 1, y: 0, duration: 7, stagger: 1.1, ease: EASE.enter }, 49)
    .to(metas, { autoAlpha: 1, y: 0, duration: 7, stagger: 1.1, ease: EASE.enter }, 51)
    .to(total, { autoAlpha: 1, y: 0, scale: 1, duration: 8, ease: EASE.pop }, 56);
  addCountUp(timeline, totalValue, 56, 10);

  timeline
    .to(
      cards,
      {
        autoAlpha: 0,
        scale: 0.3,
        rotation: (index: number) => (index % 2 === 0 ? 8 : -8),
        x: (_index: number, card: HTMLElement) => toHub(card).x,
        y: (_index: number, card: HTMLElement) => toHub(card).y,
        duration: 10,
        stagger: { each: 0.7, from: 'edges' },
        ease: EASE.exit,
      },
      66,
    )
    .to(total, { autoAlpha: 0, y: -20, scale: 0.85, duration: 6, ease: EASE.move }, 66)
    .to(hub, { autoAlpha: 0, scale: 0.6, duration: 8, ease: EASE.exit }, 72)
    .to(sceneProviders, { autoAlpha: 0, scale: 0.94, y: -40, duration: 8, ease: EASE.move }, 72)
    .to(sceneAnalytics, { autoAlpha: 1, scale: 1, y: 0, duration: 10, ease: EASE.enter }, 70)
    .to(captionAnalytics, { ...CAPTION_SHOWN, duration: 6, stagger: 1.2, ease: EASE.enter }, 73)
    .to(analyticsWindow, { autoAlpha: 1, y: 0, scale: 1, duration: 12, ease: EASE.enter }, 72);

  counts.forEach((element) => addCountUp(timeline, element, 77, 10));

  const draw = { progress: 0 };
  timeline
    .to(spark, { clipPath: 'inset(0% 0% 0% 0%)', duration: 10, ease: EASE.breathe }, 77)
    .to(
      draw,
      {
        progress: 1,
        duration: 16,
        ease: EASE.breathe,
        onUpdate: () => chart?.setProgress(draw.progress),
      },
      78,
    )
    .to(bars, { scaleX: 1, duration: 8, stagger: 1.2, ease: EASE.enter }, 84)
    .to(insight, { autoAlpha: 1, y: 0, duration: 7, ease: EASE.enter }, 90);

  // Fixed 100-unit duration: the journey timeline rescales it.
  timeline.set({}, {}, 100);

  return timeline;
}
