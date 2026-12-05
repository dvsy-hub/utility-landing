// Illustrative data: provider names are real Lviv utilities, accounts and amounts are made up.
export type ServiceKind = 'electricity' | 'water' | 'gas' | 'internet' | 'heating' | 'waste';
type BillStatus = 'due' | 'paid';

interface Provider {
  id: string;
  name: string;
  kind: ServiceKind;
  kindLabel: string;
  account: string;
  amount: number;
  status: BillStatus;
  dateLabel: string;
  changePercent: number;
}

export const DEMO_ADDRESS = {
  city: 'Львів',
  full: 'Львів, вул. Франка, 17, кв. 16',
  placeholder: 'Введіть адресу нерухомості',
  label: 'Квартира на Франка',
  district: 'Франківський район',
  postcode: '79000',
  coordinates: '49°50′ пн. ш. 24°01′ сх. д.',
} as const;

export const PROVIDERS: readonly Provider[] = [
  {
    id: 'loe',
    name: 'Львівобленерго',
    kind: 'electricity',
    kindLabel: 'Електроенергія',
    account: '4821',
    amount: 1248.6,
    status: 'due',
    dateLabel: 'до 20 груд.',
    changePercent: 12,
  },
  {
    id: 'vodokanal',
    name: 'Львівводоканал',
    kind: 'water',
    kindLabel: 'Вода й водовідведення',
    account: '0904',
    amount: 386.4,
    status: 'paid',
    dateLabel: 'сплачено 12 лист.',
    changePercent: 21,
  },
  {
    id: 'lvivgaz',
    name: 'Львівгаз',
    kind: 'gas',
    kindLabel: 'Природний газ',
    account: '6710',
    amount: 812.25,
    status: 'due',
    dateLabel: 'до 20 груд.',
    changePercent: 18,
  },
  {
    id: 'kyivstar',
    name: 'Київстар',
    kind: 'internet',
    kindLabel: 'Домашній інтернет',
    account: '2286',
    amount: 350,
    status: 'paid',
    dateLabel: 'сплачено 8 лист.',
    changePercent: 0,
  },
  {
    id: 'lvivteplo',
    name: 'Львівтеплоенерго',
    kind: 'heating',
    kindLabel: 'Опалення',
    account: '5512',
    amount: 1450,
    status: 'paid',
    dateLabel: 'сплачено 3 лист.',
    changePercent: 28,
  },
  {
    id: 'zbyranka',
    name: 'Збиранка',
    kind: 'waste',
    kindLabel: 'Вивезення сміття',
    account: '1937',
    amount: 75,
    status: 'due',
    dateLabel: 'до 15 груд.',
    changePercent: 0,
  },
];

export const TOTAL_MONTHLY = PROVIDERS.reduce((sum, provider) => sum + provider.amount, 0);
export const TOTAL_YEAR_TO_DATE = 44_260;
export const TOTAL_CHANGE_PERCENT = 4.8;

interface MonthlyPoint {
  month: string;
  electricity: number;
  water: number;
  heating: number;
}

export const MONTHLY: readonly MonthlyPoint[] = [
  { month: 'Чер', electricity: 820, water: 342, heating: 690 },
  { month: 'Лип', electricity: 860, water: 318, heating: 670 },
  { month: 'Сер', electricity: 910, water: 366, heating: 700 },
  { month: 'Вер', electricity: 1040, water: 331, heating: 720 },
  { month: 'Жов', electricity: 1115, water: 320, heating: 1130 },
  { month: 'Лис', electricity: 1248.6, water: 386.4, heating: 1450 },
];

export type SeriesKey = 'electricity' | 'water' | 'heating';

interface ChartSeries {
  key: SeriesKey;
  label: string;
}

export const CHART_SERIES: readonly ChartSeries[] = [
  { key: 'electricity', label: 'Світло' },
  { key: 'water', label: 'Вода' },
  { key: 'heating', label: 'Тепло' },
];

export const TOP_PROVIDER = PROVIDERS.reduce((top, provider) => (provider.amount > top.amount ? provider : top));
export const TOP_PROVIDER_SHARE = Math.round((TOP_PROVIDER.amount / TOTAL_MONTHLY) * 100);

const [previousMonth, currentMonth] = MONTHLY.slice(-2);
export const ELECTRICITY_INSIGHT = {
  percent: Math.round(((currentMonth.electricity - previousMonth.electricity) / previousMonth.electricity) * 100),
  amount: Math.round(currentMonth.electricity - previousMonth.electricity),
};

export const METER = {
  serial: '08 24 519',
  previous: 477,
  current: 482,
  accuracy: 98,
  providerName: 'Львівводоканал',
  providerAccount: '0904',
} as const;
