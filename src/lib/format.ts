// Hand-rolled instead of Intl: Node and browsers disagree on uk-UA output
// («₴» vs «грн», grouping spaces), which breaks hydration.

const NBSP = '\u00A0';

export function formatNumber(value: number, fractionDigits = 0): string {
  const [whole, fraction] = Math.abs(value).toFixed(fractionDigits).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${value < 0 ? '−' : ''}${grouped}${fraction ? `,${fraction}` : ''}`;
}

export const formatUah = (amount: number) => `${formatNumber(amount, 2)}${NBSP}₴`;

export const formatUahRounded = (amount: number) => `${formatNumber(amount, 0)}${NBSP}₴`;

export const formatPercent = (value: number, fractionDigits = 0) => `${formatNumber(value, fractionDigits)}%`;

export const formatMeterReading = (value: number, digits = 5) => String(Math.max(0, Math.round(value))).padStart(digits, '0');
