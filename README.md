# Комуналка+ — лендинг (Львів)

Інтерактивна презентація продукту на Next.js. Уся історія проходить в одній закріпленій сцені:
адреса → постачальники → рахунки → аналітика → тарифи → лічильник → Telegram.

## Запуск

```bash
npm install
cp .env.example .env.local   # вкажіть NEXT_PUBLIC_TELEGRAM_URL
npm run dev                  # http://localhost:5181
```

| Команда             | Що робить                   |
| ------------------- | --------------------------- |
| `npm run build`     | Продакшн-збірка             |
| `npm run start`     | Запуск збірки на порту 5181 |
| `npm run lint`      | ESLint                      |
| `npm run typecheck` | Перевірка типів             |

Без `NEXT_PUBLIC_TELEGRAM_URL` кнопки Telegram залишаються неактивними. Кнопки тарифів додають
`?start=plan_<id>_<period>`, щоб бот міг одразу відкрити вибраний тариф.

## Архітектура

```
src/
  app/                  layout, сторінка, глобальні токени
  config/site.ts        env та Telegram-посилання
  content/              увесь текст і демо-дані (copy, demo, pricing, steps)
  lib/                  format, chart (плавні криві), motion-токени, gsap, dom
  components/
    providers/          SmoothScroll (Lenis + GSAP ticker)
    layout/             Header, Footer
    ui/                 Brand, ButtonLink
    pricing/            PlanCard, BillingToggle, AnimatedNumber
    story/              Journey (сцени), JourneyStage (sticky-сцена), scenes/, timelines/
```

- **Анімація.** Одна scrub-таймлайн (`timelines/journey.ts`) керується скролом. Темп і криві
  налаштовуються в `lib/motion.ts` (`EASE`, `SCRUB`). Вузли для анімації позначені `data-anim`
  (`lib/anim.ts`), а не CSS-класами.
- **Графік.** Лінії відкриваються зліва направо від першої точки (`SpendChart`, `lib/chart.ts`).
- **Доступність.** `prefers-reduced-motion` вимикає закріплення й скрол-анімації: сцени йдуть одна за одною.
- **Тексти й ціни.** Усе в `content/`. Тарифи в `content/pricing.ts` — тимчасові, підтвердьте перед запуском.
