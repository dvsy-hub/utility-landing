export type PlanId = 'start' | 'home' | 'family';
export type BillingPeriod = 'monthly' | 'yearly';

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyMonthlyPrice: number;
  features: readonly string[];
  highlighted?: boolean;
}

// Placeholder pricing — confirm before launch.
export const PLANS: readonly Plan[] = [
  {
    id: 'start',
    name: 'Старт',
    tagline: 'Щоб спробувати на одній квартирі',
    monthlyPrice: 0,
    yearlyMonthlyPrice: 0,
    features: ['1 адреса', 'Автопошук постачальників', 'Рахунки й нагадування в Telegram', 'Аналітика за 3 місяці'],
  },
  {
    id: 'home',
    name: 'Дім',
    tagline: 'Для тих, хто хоче все під контролем',
    monthlyPrice: 79,
    yearlyMonthlyPrice: 63,
    highlighted: true,
    features: ['До 3 адрес', 'Усе зі «Старту»', 'Передача показників за фото', 'Аналітика за 12 місяців', 'Підказки, як заощадити'],
  },
  {
    id: 'family',
    name: 'Родина',
    tagline: 'Для сім’ї, оренди та дачі',
    monthlyPrice: 149,
    yearlyMonthlyPrice: 119,
    features: ['До 10 адрес', 'Усе з «Дому»', 'Спільний доступ до 5 людей', 'Звіти в PDF та Excel', 'Пріоритетна підтримка'],
  },
];

export const DEFAULT_PLAN: PlanId = 'home';

export const monthlyEquivalent = (plan: Plan, period: BillingPeriod) => (period === 'yearly' ? plan.yearlyMonthlyPrice : plan.monthlyPrice);

export const yearlyTotal = (plan: Plan) => plan.yearlyMonthlyPrice * 12;

export const planPayload = (plan: PlanId, period: BillingPeriod) => `plan_${plan}_${period}`;
