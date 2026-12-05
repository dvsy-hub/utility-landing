export interface Step {
  id: string;
  label: string;
  from: number;
  focus: number;
}

export const JOURNEY_ID = 'story';

export const STEPS: readonly Step[] = [
  { id: 'address', label: 'Адреса', from: 0, focus: 0 },
  { id: 'providers', label: 'Постачальники', from: 0.085, focus: 0.22 },
  { id: 'bills', label: 'Рахунки', from: 0.23, focus: 0.32 },
  { id: 'analytics', label: 'Аналітика', from: 0.35, focus: 0.49 },
  { id: 'pricing', label: 'Тарифи', from: 0.56, focus: 0.64 },
  { id: 'meter', label: 'Лічильник', from: 0.74, focus: 0.89 },
  { id: 'telegram', label: 'Telegram', from: 0.93, focus: 0.985 },
];

export function stepIndexAt(progress: number): number {
  let current = 0;
  STEPS.forEach((step, index) => {
    if (progress >= step.from) current = index;
  });
  return current;
}

export const stepById = (id: string) => STEPS.find((step) => step.id === id);
