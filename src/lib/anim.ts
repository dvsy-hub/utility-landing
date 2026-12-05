// Timelines target nodes through `data-anim` rather than class names,
// which CSS Modules hash.

export const ANIM = {
  sceneAddress: 'scene-address',
  addressHalo: 'address-halo',
  addressInput: 'address-input',
  scrollHint: 'scroll-hint',

  sceneProviders: 'scene-providers',
  captionProviders: 'caption-providers',
  captionBills: 'caption-bills',
  hub: 'hub',
  card: 'utility-card',
  cardCheck: 'utility-check',
  cardAmount: 'utility-amount',
  cardMeta: 'utility-meta',
  total: 'billing-total',
  totalValue: 'billing-total-value',

  sceneAnalytics: 'scene-analytics',
  analyticsWindow: 'analytics-window',
  count: 'count',
  chart: 'chart',
  spark: 'spark',
  bar: 'breakdown-bar',
  insight: 'insight',

  scenePricing: 'scene-pricing',
  pricingToggle: 'pricing-toggle',
  pricingCard: 'pricing-card',
  pricingSummary: 'pricing-summary',

  sceneMeter: 'scene-meter',
  meterWindow: 'meter-window',
  photo: 'meter-photo',
  cameraFrame: 'camera-frame',
  shutter: 'camera-shutter',
  scan: 'scan',
  sticker: 'meter-sticker',
  aiResult: 'ai-result',
  aiItem: 'ai-item',
  reading: 'reading',
  flight: 'submit-flight',
  providerLogo: 'provider-logo',
  providerOk: 'provider-ok',

  sceneFinal: 'scene-final',
  finalCard: 'final-card',
  finalOrbit: 'final-orbit',
  finalCta: 'final-cta',
  finalSymbol: 'final-symbol',
  chip: 'gather-chip',

  caption: 'caption',
  captionPart: 'caption-part',
} as const;

export type AnimName = (typeof ANIM)[keyof typeof ANIM];

export const anim = (name: AnimName) => ({ 'data-anim': name });

export const sel = (name: AnimName) => `[data-anim="${name}"]`;
