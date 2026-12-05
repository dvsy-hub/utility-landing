'use client';

import { useCallback, useId, useRef } from 'react';
import { copy } from '@/content/copy';
import { CHART_SERIES, MONTHLY, type SeriesKey } from '@/content/demo';
import { ANIM, anim } from '@/lib/anim';
import { buildAreaPath, buildSmoothPath, createSampler, type Point } from '@/lib/chart';
import { formatNumber } from '@/lib/format';
import { registerChart } from './chartController';
import styles from './SpendChart.module.css';

const WIDTH = 600;
const HEIGHT = 200;
const PAD_Y = 12;
const Y_MAX = 1600;
const Y_TICKS = [0, 400, 800, 1200, 1600];

const yOf = (value: number) => HEIGHT - PAD_Y - (value / Y_MAX) * (HEIGHT - PAD_Y * 2);
const xOf = (index: number) => ((index + 0.5) / MONTHLY.length) * WIDTH;
const percent = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

const X_START = xOf(0);
const X_END = xOf(MONTHLY.length - 1);

const series = CHART_SERIES.map((meta) => {
  const points: Point[] = MONTHLY.map((month, index) => ({ x: xOf(index), y: yOf(month[meta.key]) }));
  return { ...meta, points, path: buildSmoothPath(points), sampleY: createSampler(points) };
});

const areaPath = buildAreaPath(series[0].points, HEIGHT - PAD_Y);

const lineClass: Record<SeriesKey, string> = {
  electricity: styles.electricity,
  water: styles.water,
  heating: styles.heating,
};

export function SpendChart() {
  const gradientId = `fill-${useId().replace(/:/g, '')}`;
  const revealRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<Partial<Record<SeriesKey, HTMLSpanElement | null>>>({});

  const setProgress = useCallback((progress: number) => {
    const clamped = Math.min(1, Math.max(0, progress));
    const x = X_START + (X_END - X_START) * clamped;

    if (revealRef.current) {
      revealRef.current.style.clipPath = clamped >= 1 ? 'none' : `inset(-12px ${(100 - (x / WIDTH) * 100).toFixed(3)}% -12px -12px)`;
    }
    for (const item of series) {
      const dot = dotRefs.current[item.key];
      if (!dot) continue;
      dot.style.left = percent(x, WIDTH);
      dot.style.top = percent(item.sampleY(x), HEIGHT);
    }
  }, []);

  const register = useCallback((node: HTMLDivElement | null) => (node ? registerChart(node, { setProgress }) : undefined), [setProgress]);

  return (
    <div ref={register} className={styles.chart} role="img" aria-label={copy.analytics.chartAria} {...anim(ANIM.chart)}>
      <div className={styles.yAxis} aria-hidden="true">
        {Y_TICKS.map((tick) => (
          <span key={tick} style={{ top: percent(yOf(tick), HEIGHT) }}>
            {formatNumber(tick)}
          </span>
        ))}
      </div>

      <div className={styles.plot} aria-hidden="true">
        <svg className={styles.layer} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
          {Y_TICKS.map((tick) => (
            <line key={tick} x1="0" x2={WIDTH} y1={yOf(tick)} y2={yOf(tick)} className={styles.gridLine} />
          ))}
        </svg>

        <div ref={revealRef} className={styles.layer}>
          <svg className={styles.layer} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f9f900" stopOpacity="0.55" />
                <stop offset="1" stopColor="#f9f900" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#${gradientId})`} />
            {series
              .slice()
              .reverse()
              .map((item) => (
                <path key={item.key} d={item.path} className={`${styles.line} ${lineClass[item.key]}`} />
              ))}
          </svg>
        </div>

        {series.map((item) => (
          <span
            key={item.key}
            ref={(node) => {
              dotRefs.current[item.key] = node;
            }}
            className={`${styles.dot} ${lineClass[item.key]}`}
            style={{ left: percent(X_END, WIDTH), top: percent(item.points[item.points.length - 1].y, HEIGHT) }}
          />
        ))}
      </div>

      <div className={styles.xAxis} aria-hidden="true">
        {MONTHLY.map((month) => (
          <span key={month.month}>{month.month}</span>
        ))}
      </div>
    </div>
  );
}
