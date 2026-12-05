import { ANIM, sel } from '@/lib/anim';
import { formatMeterReading, formatUah, formatUahRounded } from '@/lib/format';

const FORMATTERS = {
  uah: formatUah,
  uah0: formatUahRounded,
  meter: formatMeterReading,
} as const;

type CountFormat = keyof typeof FORMATTERS;

export const captionParts = (caption: Element | null) =>
  caption ? Array.from(caption.querySelectorAll<HTMLElement>(sel(ANIM.captionPart))) : [];

export const CAPTION_HIDDEN = { autoAlpha: 0, y: 28 } as const;
export const CAPTION_SHOWN = { autoAlpha: 1, y: 0 } as const;

export function addCountUp(timeline: gsap.core.Timeline, element: HTMLElement, at: number, duration: number, ease = 'power2.out') {
  const target = Number(element.dataset.count);
  const format = FORMATTERS[(element.dataset.format as CountFormat) ?? 'uah'];
  const state = { value: 0 };

  element.textContent = format(0);
  timeline.to(
    state,
    {
      value: target,
      duration,
      ease,
      onUpdate: () => {
        element.textContent = format(state.value);
      },
    },
    at,
  );
}
