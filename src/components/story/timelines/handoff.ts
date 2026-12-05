import { ANIM } from '@/lib/anim';
import { centerWithin, vectorBetween } from '@/lib/dom';
import { gsap } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import type { StoryContext } from '../context';
import { addCountUp } from './helpers';

export function buildHandoffTimeline(story: StoryContext): gsap.core.Timeline {
  const { one, all, isMobile } = story;

  const sceneMeter = one(ANIM.sceneMeter);
  const sceneFinal = one(ANIM.sceneFinal);

  const meterWindow = one(ANIM.meterWindow);
  const photo = one(ANIM.photo);
  const frame = one(ANIM.cameraFrame);
  const shutter = one(ANIM.shutter);
  const scan = one(ANIM.scan);
  const sticker = one(ANIM.sticker);
  const result = one(ANIM.aiResult);
  const items = all(ANIM.aiItem);
  const reading = one(ANIM.reading);
  const flight = one(ANIM.flight);
  const providerLogo = one(ANIM.providerLogo);
  const providerOk = one(ANIM.providerOk);

  const finalCard = one(ANIM.finalCard);
  const orbit = one(ANIM.finalOrbit);
  const symbol = one(ANIM.finalSymbol);
  const cta = one(ANIM.finalCta);
  const chips = all(ANIM.chip);

  const toSymbol = (chip: HTMLElement) => vectorBetween(chip, symbol, sceneFinal);

  gsap.set(sceneFinal, { autoAlpha: 0 });
  gsap.set(finalCard, { autoAlpha: 0, scale: 0.82, y: 60, rotation: 3 });
  gsap.set(frame, { autoAlpha: 0, scale: 1.25 });
  gsap.set(shutter, { autoAlpha: 0 });
  gsap.set(scan, { autoAlpha: 0, yPercent: -100 });
  gsap.set(sticker, { autoAlpha: 0, y: -8, scale: 0.9 });
  gsap.set(result, { autoAlpha: 0, x: isMobile ? 0 : 70, y: isMobile ? 24 : 0, rotation: isMobile ? 0 : 2 });
  gsap.set(items, { autoAlpha: 0, y: 16 });
  gsap.set(flight, { autoAlpha: 0 });
  gsap.set(providerOk, { scale: 0 });
  gsap.set(chips, { autoAlpha: 0, scale: 0.6 });
  gsap.set(symbol, { scale: 0.4 });
  if (!isMobile) gsap.set(meterWindow, { gridTemplateColumns: '1fr 0fr', columnGap: '0px' });

  const timeline = gsap.timeline({ defaults: { ease: 'none' } });

  timeline
    .to(frame, { autoAlpha: 1, scale: 1, duration: 10, ease: EASE.enter }, 5)
    .to(shutter, { autoAlpha: 0.85, duration: 1.5, ease: 'power2.out' }, 17)
    .to(shutter, { autoAlpha: 0, duration: 5, ease: 'power2.in' }, 18.5)
    .to(sticker, { autoAlpha: 1, y: 0, scale: 1, duration: 4, ease: EASE.pop }, 19);

  timeline
    .to(scan, { autoAlpha: 1, duration: 2 }, 22)
    .to(scan, { yPercent: 0, duration: 18, ease: EASE.breathe }, 22)
    .to(scan, { autoAlpha: 0, duration: 3, ease: EASE.move }, 40);

  if (!isMobile) {
    timeline.to(meterWindow, { gridTemplateColumns: '1.08fr 0.92fr', columnGap: '22px', duration: 12, ease: EASE.move }, 36);
  }
  timeline
    .to(result, { autoAlpha: 1, x: 0, y: 0, rotation: 0, duration: 10, ease: EASE.enter }, 40)
    .to(items, { autoAlpha: 1, y: 0, duration: 7, stagger: 1.3, ease: EASE.enter }, 44);
  addCountUp(timeline, reading, 46, 9, 'power2.out');

  // Measured lazily: the result column only gets its final width mid-timeline.
  const flightStart = () => centerWithin(photo, meterWindow);
  const flightEnd = () => centerWithin(providerLogo, meterWindow);

  timeline
    .set(flight, { x: () => flightStart().x, y: () => flightStart().y, autoAlpha: 0, scale: 0.5 }, 56)
    .to(flight, { autoAlpha: 1, scale: 1, duration: 3, ease: EASE.enter }, 56.1)
    .to(flight, { x: () => flightEnd().x, duration: 9, ease: 'power1.inOut' }, 56.5)
    .to(flight, { y: () => flightEnd().y, duration: 9, ease: 'power3.inOut' }, 56.5)
    .to(flight, { autoAlpha: 0, scale: 0.3, duration: 3, ease: EASE.exit }, 65)
    .to(providerOk, { scale: 1, duration: 4, ease: EASE.pop }, 65.5);

  timeline
    .to(sceneMeter, { autoAlpha: 0, scale: 0.92, y: -40, duration: 12, ease: EASE.move }, 70)
    .to(sceneFinal, { autoAlpha: 1, duration: 3 }, 72)
    .to(chips, { autoAlpha: 1, scale: 1, duration: 6, stagger: 0.8, ease: EASE.enter }, 72)
    .to(
      chips,
      {
        x: (_index: number, chip: HTMLElement) => toSymbol(chip).x,
        y: (_index: number, chip: HTMLElement) => toSymbol(chip).y,
        scale: 0.2,
        autoAlpha: 0,
        duration: 10,
        stagger: 0.8,
        ease: EASE.exit,
      },
      80,
    )
    .to(finalCard, { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 14, ease: EASE.settle }, 82)
    .to(symbol, { scale: 1, duration: 8, ease: EASE.pop }, 86)
    .to(orbit, { rotation: 70, duration: 18, ease: 'none' }, 82)
    .to(cta, { scale: 1.05, duration: 2.5, yoyo: true, repeat: 1, ease: EASE.breathe }, 95);

  // Fixed 100-unit duration: the journey timeline rescales it.
  timeline.set({}, {}, 100);

  return timeline;
}
