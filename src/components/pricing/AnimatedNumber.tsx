'use client';

import { useRef, useState } from 'react';
import { formatNumber } from '@/lib/format';
import { gsap, useGSAP } from '@/lib/gsap';
import { EASE, prefersReducedMotion } from '@/lib/motion';

const format = (n: number) => formatNumber(Math.round(n));

export function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [initial] = useState(value);
  const current = useRef({ n: value });

  useGSAP(
    () => {
      const node = ref.current;
      if (!node || current.current.n === value) return;

      if (prefersReducedMotion()) {
        current.current.n = value;
        node.textContent = format(value);
        return;
      }

      gsap.to(current.current, {
        n: value,
        duration: 0.9,
        ease: EASE.enter,
        overwrite: true,
        onUpdate: () => {
          node.textContent = format(current.current.n);
        },
      });
    },
    { dependencies: [value] },
  );

  return <span ref={ref}>{format(initial)}</span>;
}
