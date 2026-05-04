# Variant A — что осталось сделать

## 1. Подготовить прод-развертывание

- загрузить код на сервер / в репозиторий деплоя
- установить зависимости внутри `Variant A`
- настроить production build:
  - `npm install`
  - `npm run build`
  - `npm run start`
- выбрать способ запуска:
  - PM2
  - Docker
  - systemd
  - Vercel / self-hosted Node runtime

## 2. Подключить домен

Нужно настроить:

- DNS-записи
- SSL
- reverse proxy / nginx / Caddy
- canonical host
- редиректы `http -> https`

Проверить:

- открывается `/`
- открывается `/free-test`
- ссылки CTA не ломаются
- внешние PDF из футера открываются

## 3. Настроить UTM и атрибуцию

Файлы:

- `lib/funnel.ts`
- `content/site-copy.ts`
- `app/page.tsx`
- `app/free-test/page.tsx`

Что нужно сделать:

- подтвердить финальный список UTM/source/campaign параметров
- при необходимости добавить:
  - `utm_id`
  - `click_id`
  - `adset`
  - `creative`
  - `placement`
- решить, нужно ли сохранять атрибуцию:
  - только в query
  - в cookie
  - в localStorage / sessionStorage
  - одновременно в frontend и backend

## 4. Подключить email capture и storage

Сейчас frontend готов, но нет завершенной backend-цепочки.

Подключить:

- API endpoint сохранения email
- базу данных / CRM / ESP
- валидацию email на backend
- логирование ошибок сохранения

Рекомендуемый состав записи:

- `email`
- `marketing_consent`
- `cashback_eligibility`
- `variant`
- `funnel_id`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_term`
- `utm_content`
- `source`
- `medium`
- `campaign`
- `landing_url`
- `created_at`
- `session_id` / `client_id` / `click_id` при наличии

Файл для подключения:

- `lib/funnel.ts`
  - `submitCashbackClaim()`

Env:

- `NEXT_PUBLIC_AEZA_EMAIL_CAPTURE_ENDPOINT`

## 5. Подключить финальный redirect и match в продукте

Сейчас URL собирается во frontend, но backend AÉZA должен уметь принять и обработать:

- email
- cashback flag
- consent flag
- variant
- funnel ID
- UTM/source параметры

Файл:

- `lib/funnel.ts`
  - `buildSignupUrl()`

Нужно подтвердить с backend:

- какие параметры обязательны
- какие имена полей ожидаются
- как именно помечается eligibility на cashback
- должен ли происходить авто-match по email

## 6. Настроить отслеживание конверсий

Нужно уметь ответить на 4 вопроса:

1. Пользователь открыл landing?
2. Пользователь дошел до `/free-test`?
3. Пользователь оставил email?
4. Пользователь создал аккаунт и/или реально купил сервер?

Минимальный набор событий:

- `landing_view`
- `cta_try_free_click`
- `free_test_view`
- `terminator_loaded`
- `email_capture_submit`
- `account_created`
- `first_top_up_done`
- `server_purchased`

Что нужно решить архитектурно:

- какие события идут из frontend
- какие должны подтверждаться backend/postback
- как связать lead с account и покупкой

Лучший вариант:

- frontend пишет lead и click/session attribution
- backend AÉZA шлет postback или пишет в общую таблицу:
  - account_created
  - first_payment
  - server_created / server_paid

## 7. Подключить систему писем

Нужно реализовать автоматическую email-цепочку по funnel-логике.

Источник структуры:

- `https://docs.google.com/document/d/1mKk0n4-q0bSN7E7DJTYu7jWbO-0OEBtTGzwGUE-9Bl0/edit?tab=t.36wquhvbo94o`

Важно:

- в текущем handoff этот документ указан как внешний source of truth
- тексты/тайминги писем нужно сверить вручную по этому документу перед запуском

Что нужно подключить:

- ESP / email service
- событие старта цепочки после сохранения email
- сегментация:
  - оставил email, но не создал аккаунт
  - создал аккаунт, но не пополнил баланс
  - пополнил баланс, но не создал сервер
- suppression / unsubscribe / consent handling

## 8. Проверка перед запуском

- домен и SSL работают
- все CTA ведут в правильные URL
- email реально сохраняется
- lead можно связать с account
- account можно связать с покупкой сервера
- UTM доходят до backend
- письма реально запускаются по событиям
- аналитика считает Variant A отдельно от остальных сценариев

