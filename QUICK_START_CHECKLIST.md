# 📋 Быстрый старт - Чеклист

Используйте этот чеклист для быстрого запуска проекта в продакшен.

---

## ✅ Предварительная подготовка

- [x] Все исправления применены
- [x] Проект успешно собирается (`npm run build`)
- [x] Документация создана

---

## 🔧 Шаг 1: Настройка сервисов (1-2 часа)

### Upstash Redis (15 минут)
- [ ] Зарегистрироваться на https://upstash.com
- [ ] Создать Redis базу (регион: ближайший)
- [ ] Скопировать `UPSTASH_REDIS_REST_URL`
- [ ] Скопировать `UPSTASH_REDIS_REST_TOKEN`

### Resend Email (20 минут)
- [ ] Зарегистрироваться на https://resend.com
- [ ] Добавить домен
- [ ] Добавить DNS записи у регистратора
- [ ] Дождаться верификации (5-30 минут)
- [ ] Создать API ключ
- [ ] Скопировать `RESEND_API_KEY`
- [ ] Обновить `from:` адрес в `src/lib/email.ts`

### Stripe Payment (30 минут)
- [ ] Зарегистрироваться на https://stripe.com
- [ ] Активировать аккаунт
- [ ] Создать продукт "Pro Plan" - $5/month recurring
- [ ] Скопировать Price ID (`price_...`)
- [ ] Скопировать Secret key (`sk_live_...`)
- [ ] Скопировать Publishable key (`pk_live_...`)
- [ ] Настроить Webhook:
  - URL: `https://yourdomain.com/api/stripe/webhook`
  - События: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
- [ ] Скопировать Webhook Secret (`whsec_...`)

### Sentry (Опционально, 10 минут)
- [ ] Зарегистрироваться на https://sentry.io
- [ ] Создать проект Next.js
- [ ] Скопировать DSN
- [ ] Добавить `NEXT_PUBLIC_SENTRY_DSN`

---

## 🗄️ Шаг 2: База данных (15 минут)

### Вариант A: Supabase (Рекомендуется)
- [ ] Зарегистрироваться на https://supabase.com
- [ ] Создать новый проект
- [ ] Скопировать Connection String (Transaction mode)
- [ ] Сохранить как `DATABASE_URL`

### Вариант B: Neon
- [ ] Зарегистрироваться на https://neon.tech
- [ ] Создать проект
- [ ] Скопировать Connection String

### Вариант C: Railway
- [ ] Зарегистрироваться на https://railway.app
- [ ] Создать PostgreSQL сервис
- [ ] Скопировать `DATABASE_URL`

---

## 🔐 Шаг 3: Генерация секретов (5 минут)

```bash
# NEXTAUTH_SECRET
openssl rand -base64 32
# Результат: [скопируйте сюда]

# IP_HASH_SALT
openssl rand -base64 32
# Результат: [скопируйте сюда]
```

- [ ] Сгенерировать `NEXTAUTH_SECRET`
- [ ] Сгенерировать `IP_HASH_SALT`

---

## 🚀 Шаг 4: Деплой на Vercel (30 минут)

### Установка и инициализация
```bash
# Установить Vercel CLI
npm i -g vercel

# Логин
vercel login

# Инициализация
cd C:\script\link-manager
vercel
```

- [ ] Установить Vercel CLI
- [ ] Залогиниться
- [ ] Инициализировать проект

### Настройка Environment Variables

Перейдите в Vercel Dashboard → Settings → Environment Variables

```bash
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="[ваш сгенерированный секрет]"

# Security
IP_HASH_SALT="[ваш сгенерированный salt]"

# Rate Limiting
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."

# Email
RESEND_API_KEY="re_..."

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_PRICE_ID="price_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."

# App Config
NEXT_PUBLIC_APP_URL="https://yourdomain.com"

# Sentry (Optional)
NEXT_PUBLIC_SENTRY_DSN="https://..."
```

- [ ] Добавить все environment variables
- [ ] Проверить что все ключи правильные

### Миграция базы данных

```bash
# Установить DATABASE_URL локально
export DATABASE_URL="postgresql://..."

# Применить миграции
npx prisma db push
```

- [ ] Применить миграции к production базе

### Production деплой

```bash
vercel --prod
```

- [ ] Задеплоить на production
- [ ] Дождаться завершения (2-3 минуты)
- [ ] Открыть URL и проверить что сайт работает

### Настройка домена

- [ ] Добавить кастомный домен в Vercel
- [ ] Настроить DNS записи у регистратора
- [ ] Дождаться верификации (5-10 минут)
- [ ] Обновить `NEXTAUTH_URL` и `NEXT_PUBLIC_APP_URL`

---

## 🧪 Шаг 5: Тестирование (2-3 часа)

### Базовая проверка
- [ ] Сайт открывается по домену
- [ ] SSL работает (https://)
- [ ] Главная страница загружается
- [ ] Pricing страница работает

### Регистрация и аутентификация
- [ ] Регистрация работает
- [ ] Verification email приходит
- [ ] Клик по ссылке верификации работает
- [ ] Логин работает
- [ ] Forgot password отправляет email
- [ ] Reset password работает

### Dashboard (Free план)
- [ ] Dashboard загружается
- [ ] Добавление 1-й ссылки работает
- [ ] Добавление 2-й ссылки работает
- [ ] Добавление 3-й ссылки работает
- [ ] Блокировка 4-й ссылки работает
- [ ] Drag & drop работает
- [ ] Редактирование работает
- [ ] Удаление работает

### Stripe Integration
- [ ] Кнопка "Upgrade to Pro" работает
- [ ] Checkout открывается
- [ ] Тестовая оплата проходит (карта: 4242 4242 4242 4242)
- [ ] Webhook получен (проверить Stripe Dashboard)
- [ ] План обновлен на Pro
- [ ] Разблокированы Pro функции

### Pro функции
- [ ] Добавление 4+ ссылок работает
- [ ] Analytics доступна
- [ ] Графики отображаются
- [ ] Theme customization работает
- [ ] Watermark убран

### GDPR
- [ ] Экспорт данных скачивает JSON
- [ ] Удаление аккаунта работает (с подтверждением)
- [ ] Privacy Policy доступна
- [ ] Terms доступны

### Rate Limiting
- [ ] 6+ попыток логина блокируются
- [ ] Сообщение об ошибке корректное
- [ ] Через 15 минут доступ восстанавливается

### Public Profile
- [ ] Публичный профиль открывается (/username)
- [ ] Ссылки отображаются
- [ ] Клики отслеживаются
- [ ] Тема применяется корректно

---

## 📊 Шаг 6: Мониторинг (30 минут)

### Vercel Analytics
- [ ] Включить Analytics в Vercel Dashboard
- [ ] Проверить что данные собираются

### Sentry (если настроен)
- [ ] Проверить что ошибки попадают в Sentry
- [ ] Настроить алерты (Error rate > 1%)

### Stripe Dashboard
- [ ] Проверить что платежи отображаются
- [ ] Проверить что webhooks работают

### Upstash Dashboard
- [ ] Проверить что команды выполняются
- [ ] Проверить memory usage

---

## 🎉 Шаг 7: Запуск!

### Soft Launch (Неделя 1)
- [ ] Пригласить 10-20 beta тестеров
- [ ] Собрать обратную связь
- [ ] Исправить критичные баги
- [ ] Оптимизировать на основе метрик

### Public Launch (Неделя 2-3)
- [ ] Подготовить маркетинговые материалы
- [ ] Запустить на Product Hunt
- [ ] Анонсировать в социальных сетях
- [ ] Мониторить метрики (регистрации, конверсия)

---

## 📝 Полезные команды

```bash
# Проверить статус деплоя
vercel ls

# Посмотреть логи
vercel logs

# Добавить environment variable
vercel env add VARIABLE_NAME production

# Удалить environment variable
vercel env rm VARIABLE_NAME production

# Проверить домены
vercel domains ls

# Откатить деплой
vercel rollback
```

---

## 🐛 Troubleshooting

### Проблема: Database connection failed
```bash
# Решение:
1. Проверить DATABASE_URL
2. Убедиться что IP Vercel в whitelist
3. Проверить SSL mode (?sslmode=require)
```

### Проблема: Stripe webhook не работает
```bash
# Решение:
1. Проверить URL в Stripe Dashboard
2. Проверить STRIPE_WEBHOOK_SECRET
3. Проверить логи в Stripe Dashboard → Webhooks
```

### Проблема: Email не отправляются
```bash
# Решение:
1. Проверить RESEND_API_KEY
2. Убедиться что домен верифицирован
3. Проверить from: адрес в src/lib/email.ts
```

---

## ✅ Готово!

Когда все пункты отмечены - ваш проект успешно запущен! 🎊

**Следующие шаги:**
1. Мониторить метрики
2. Собирать feedback
3. Итерировать и улучшать
4. Масштабировать

**Удачи с запуском! 🚀**
