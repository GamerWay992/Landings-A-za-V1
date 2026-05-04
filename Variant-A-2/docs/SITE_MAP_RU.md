# Variant A — карта проекта

## 1. Что это за вариант

`Variant A` — основная test-first воронка:

`Landing page -> free test -> email capture -> create account / buy server`

Это версия, где пользователь сначала попадает на лендинг, затем в тестовый funnel, оставляет email ради cashback и только после этого уходит в основной продукт.

## 2. Маршруты

- `app/page.tsx`
  - главная landing page
  - собирает UTM/атрибуцию и передает их в CTA
- `app/free-test/page.tsx`
  - funnel-страница
  - здесь сценарий строго линейный: тест -> email -> buy
- `app/layout.tsx`
  - глобальный layout
  - сюда безопаснее всего подключать домен-зависимые и глобальные интеграции:
    - cookie banner
    - GTM / dataLayer
    - пиксели
    - чат
    - глобальные провайдеры

## 3. Основные папки

### `components/landing`

- `landing-page.tsx`
  - главный файл лендинга
  - собирает все секции в правильном порядке
  - именно здесь менять порядок блоков, CTA-позиции и крупные UX-решения

### `components/funnel`

- `funnel-page.tsx`
  - тонкая обертка funnel-страницы
- `funnel-flow.tsx`
  - главный файл логики funnel page
  - здесь:
    - email field
    - consent checkbox
    - unlock логика кнопки
    - submit cashback/email capture
    - redirect в основной продукт

### `components/ui`

- `nav-bar.tsx`
  - верхний фиксированный хедер
- `site-footer.tsx`
  - юридический футер
- `button.tsx`
  - общие кнопки / button-link
- `funnel-link.tsx`
  - CTA-ссылки с учетом маршрута варианта
- `showcase-frame.tsx`
  - hero box со статичным визуальным showcase
- `audience-showcase-card.tsx`
  - карточки секции аудиторий
- `terminal-placeholder.tsx`
  - embed/обертка для Terminator
  - если AÉZA поменяет URL или embed-параметры, править здесь
- `faq-accordion.tsx`
  - FAQ-аккордеон
- `scroll-to-top.tsx`
  - кнопка наверх
- `section-intro.tsx`
  - общий intro-блок секций

### `components/motion`

- `section-transition.tsx`
  - scroll-based анимация появления секций
- `text-reveal.tsx`
  - reveal для заголовков
- `fade-in.tsx`
  - локальные мягкие появления
- `hover-card.tsx`
  - hover-поведение карточек
- `count-up.tsx`
  - счетчики в hero
- `scroll-progress.tsx`
  - верхний индикатор прогресса
- `stagger-children.tsx`
  - последовательное появление списков/сеток

### `content`

- `site-copy.ts`
  - единый источник:
    - текстов
    - route-конфигов
    - funnel ID
    - variant ID
    - CTA-базовых URL
    - structured data для секций

### `lib`

- `funnel.ts`
  - главный файл интеграций funnel-логики
  - здесь:
    - сбор UTM/source/variant/funnelId
    - сбор redirect URL
    - payload email capture
    - signup URL
- `analytics.ts`
  - единая frontend-точка для аналитических событий
  - сейчас пишет в `window.dataLayer`, если он есть

### `public`

- `public/logo/aeza-new-logo.png`
  - основной логотип

## 4. Где подключать важные вещи

### Домен и deployment

- `next.config.ts`
- `app/layout.tsx`
- серверная конфигурация вне репозитория

### Signup / create account URL

- `content/site-copy.ts`
  - `siteConfig.signupBaseUrl`

### Маршрут из landing в funnel

- `content/site-copy.ts`
  - `siteConfig.funnelRoute`
- `lib/funnel.ts`
  - `buildFunnelHref()`

### Email capture / cashback

- `lib/funnel.ts`
  - `submitCashbackClaim()`
- `components/funnel/funnel-flow.tsx`
  - UI + submit

### Аналитика / события

- `lib/analytics.ts`
- `components/funnel/funnel-flow.tsx`
- при необходимости `app/layout.tsx` для глобального SDK

### Визуальные media-слоты

- hero:
  - `components/ui/showcase-frame.tsx`
- карточки и pricing-сцены:
  - `components/ui/audience-showcase-card.tsx`
  - `components/landing/landing-page.tsx`

### Terminator

- `components/ui/terminal-placeholder.tsx`

## 5. Что девам не нужно делать

- Не править copy прямо в JSX.
- Не собирать redirect query прямо в кнопках.
- Не добавлять альтернативные пути в `/free-test`, если это не подтверждено продуктово.
- Не менять порядок секций без проверки аналитики и воронки.

## 6. Что читать после этой карты

- `docs/CHTO_OSTALOS_SDELAT_RU.md`
