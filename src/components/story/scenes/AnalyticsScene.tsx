import { ArrowUpRight, House, Sparkles } from 'lucide-react';
import { copy } from '@/content/copy';
import {
  CHART_SERIES,
  DEMO_ADDRESS,
  ELECTRICITY_INSIGHT,
  MONTHLY,
  PROVIDERS,
  TOP_PROVIDER,
  TOP_PROVIDER_SHARE,
  TOTAL_CHANGE_PERCENT,
  TOTAL_MONTHLY,
  TOTAL_YEAR_TO_DATE,
} from '@/content/demo';
import { ANIM, anim } from '@/lib/anim';
import { buildSmoothPath } from '@/lib/chart';
import { formatPercent, formatUah, formatUahRounded } from '@/lib/format';
import { Scene, SceneCaption } from '../Scene';
import { SpendChart } from '../SpendChart';
import styles from './AnalyticsScene.module.css';

const SPARK_W = 180;
const SPARK_H = 48;
const sparkValues = MONTHLY.map((month) => month.electricity);
const sparkMin = Math.min(...sparkValues);
const sparkMax = Math.max(...sparkValues);
const sparkPath = buildSmoothPath(
  sparkValues.map((value, index) => ({
    x: (index / (sparkValues.length - 1)) * SPARK_W,
    y: SPARK_H - 6 - ((value - sparkMin) / (sparkMax - sparkMin)) * (SPARK_H - 12),
  })),
);

const BREAKDOWN = PROVIDERS.slice(0, 4);
const BAR_SCALE = 1500;
const formatChange = (percent: number) => (percent > 0 ? `+${percent}%` : `${percent}%`);

export function AnalyticsScene() {
  return (
    <Scene name={ANIM.sceneAnalytics} label={copy.analytics.title}>
      <SceneCaption eyebrow={copy.analytics.eyebrow} title={copy.analytics.title} text={copy.analytics.text} />

      <div className={styles.window} role="group" aria-label={copy.analytics.windowLabel} {...anim(ANIM.analyticsWindow)}>
        <div className={styles.top}>
          <span className={styles.homeIcon} aria-hidden="true">
            <House size={18} />
          </span>
          <span className={styles.topTitle}>
            <b>{DEMO_ADDRESS.label}</b>
            <small>{copy.analytics.overview}</small>
          </span>
          <span className={styles.period}>{copy.analytics.period}</span>
          <span className={styles.live}>
            <i aria-hidden="true" />
            {copy.analytics.updated}
          </span>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.main}`}>
            <small>{copy.analytics.monthTotal}</small>
            <strong data-count={TOTAL_MONTHLY} data-format="uah" {...anim(ANIM.count)}>
              {formatUah(TOTAL_MONTHLY)}
            </strong>
            <span>
              <i aria-hidden="true" />
              {copy.analytics.monthDelta(formatPercent(TOTAL_CHANGE_PERCENT, 1))}
            </span>
            <div className={styles.spark} aria-hidden="true" {...anim(ANIM.spark)}>
              <svg viewBox={`0 0 ${SPARK_W} ${SPARK_H}`} preserveAspectRatio="none">
                <path d={sparkPath} />
              </svg>
            </div>
          </div>

          <div className={`${styles.card} ${styles.year}`}>
            <small>{copy.analytics.yearTotal}</small>
            <b data-count={TOTAL_YEAR_TO_DATE} data-format="uah0" {...anim(ANIM.count)}>
              {formatUahRounded(TOTAL_YEAR_TO_DATE)}
            </b>
            <span>{copy.analytics.providerCount(PROVIDERS.length)}</span>
          </div>

          <div className={`${styles.card} ${styles.category}`}>
            <small>{copy.analytics.topCategory}</small>
            <b>
              {TOP_PROVIDER.kindLabel} <span>{TOP_PROVIDER_SHARE}%</span>
            </b>
            <div className={styles.share} aria-hidden="true">
              <i style={{ width: `${TOP_PROVIDER_SHARE}%` }} />
            </div>
            <span>
              {TOP_PROVIDER.name} · {formatUah(TOP_PROVIDER.amount)}
            </span>
          </div>

          <div className={`${styles.card} ${styles.chartCard}`}>
            <div className={styles.chartHead}>
              <div>
                <small>{copy.analytics.chartLabel}</small>
                <b>{copy.analytics.chartTitle}</b>
              </div>
              <ul className={styles.legend}>
                {CHART_SERIES.map((item) => (
                  <li key={item.key} data-series={item.key}>
                    <i aria-hidden="true" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.chartBody}>
              <SpendChart />
            </div>
          </div>

          <div className={`${styles.card} ${styles.breakdown}`}>
            <small>{copy.analytics.breakdown}</small>
            <ul>
              {BREAKDOWN.map((provider) => (
                <li key={provider.id} className={styles.row}>
                  <span>{provider.kindLabel}</span>
                  <b>{formatUah(provider.amount)}</b>
                  <em>{formatChange(provider.changePercent)}</em>
                  <i style={{ width: `${Math.max(8, (provider.amount / BAR_SCALE) * 100)}%` }} {...anim(ANIM.bar)} />
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.insight} {...anim(ANIM.insight)}>
            <span className={styles.insightIcon} aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <div>
              <small>{copy.analytics.tip}</small>
              <b>{copy.analytics.tipTitle(ELECTRICITY_INSIGHT.percent)}</b>
              <p>{copy.analytics.tipText(formatUahRounded(ELECTRICITY_INSIGHT.amount))}</p>
            </div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
        </div>
      </div>
    </Scene>
  );
}
