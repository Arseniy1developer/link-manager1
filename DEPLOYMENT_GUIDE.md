# 🚀 Deployment Guide - Link Manager

**Полное руководство по деплою в продакшен**

---

## 📋 Предварительные требования

- ✅ Все исправления применены
- ✅ Проект успешно собирается (`npm run build`)
- ✅ PostgreSQL база данных готова
- ⏳ Аккаунты в Upstash, Resend, Stripe

---

## 🎯 Вариант 1: Vercel (Рекомендуется)

### Преимущества
- ✅ Автоматический деплой из Git
- ✅ Встроенный CDN
- ✅ Serverless функции
- ✅ Автоматические SSL сертификаты
- ✅ Preview deployments для PR

### Шаг 1: Подготовка базы данных

#### Вариант A: Supabase (Рекомендуется)
```bash
# 1. Зарегистрируйтесь на https://supabase.com
# 2. Создайте новый проект
# 3. Скопируйте Connection String (Transaction mode)
# Пример: postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
```

#### Вариант B: Neon
```bash
# 1. Зарегистрируйтесь на https://neon.tech
# 2. Создайте новый проект
# 3. Скопируйте Connection String
```

#### Вариант C: Railway
```bash
# 1. Зарегистрируйтесь на https://railway.app
# 2. Создайте PostgreSQL сервис
# 3. Скопируйте DATABASE_URL
```

### Шаг 2: Настройка Vercel

```bash
# 1. Установите Vercel CLI
npm i -g vercel

# 2. Логин
vercel login

# 3. Инициализация проекта
cd C:\script\link-manager
vercel

# Ответьте на вопросы:
# ? Set up and deploy "C:\script\link-manager"? [Y/n] y
# ? Which scope do you want to deploy to? [Ваш аккаунт]
# ? Link to existing project? [N/y] n
# ? What's your project's name? link-manager
# ? In which directory is your code located? ./
# ? Want to override the settings? [y/N] n
```

### Шаг 3: Настройка Environment Variables

Перейдите в Vercel Dashboard → Settings → Environment Variables

#### Production Variables
```bash
# Database
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="[GENERATE_NEW_SECRET]"

# Security
IP_HASH_SALT="[GENERATE_NEW_SALT]"

# Rate Limiting (Upstash)
UPSTASH_REDIS_REST_URL="https://[YOUR-REDIS].upstash.io"
UPSTASH_REDIS_REST_TOKEN="[YOUR-TOKEN]"

# Email (Resend)
RESEND_API_KEY="re_[YOUR-KEY]"

# Stripe
STRIPE_SECRET_KEY="sk_live_[YOUR-KEY]"
STRIPE_PRICE_ID="price_[YOUR-PRICE-ID]"
STRIPE_WEBHOOK_SECRET="whsec_[YOUR-WEBHOOK-SECRET]"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_[YOUR-KEY]"

# App Config
NEXT_PUBLIC_APP_URL="https://yourdomain.com"

# Sentry (Optional)
NEXT_PUBLIC_SENTRY_DSN="https://[YOUR-DSN]@sentry.io/[PROJECT-ID]"
```

#### Генерация секретов
```bash
# NEXTAUTH_SECRET
openssl rand -base64 32

# IP_HASH_SALT
openssl rand -base64 32
```

### Шаг 4: Миграция базы данных

```bash
# Установите переменные локально для миграции
export DATABASE_URL="postgresql://..."

# Примените миграции
npx prisma db push

# Или создайте миграцию
npx prisma migrate deploy
```

### Шаг 5: Деплой

```bash
# Production деплой
vercel --prod

# Vercel автоматически:
# - Установит зависимости
# - Соберет проект
# - Задеплоит на production домен
```

### Шаг 6: Настройка кастомного домена

1. Перейдите в Vercel Dashboard → Settings → Domains
2. Добавьте ваш домен (например: linkmanager.app)
3. Настройте DNS записи у вашего регистратора:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. Дождитесь верификации (5-10 минут)
5. Обновите `NEXTAUTH_URL` и `NEXT_PUBLIC_APP_URL` в environment variables

---

## 🎯 Вариант 2: Railway

### Преимущества
- ✅ Простая настройка
- ✅ Встроенная PostgreSQL
- ✅ Автоматический деплой из Git
- ✅ $5 бесплатно каждый месяц

### Шаг 1: Создание проекта

```bash
# 1. Зарегистрируйтесь на https://railway.app
# 2. Создайте новый проект
# 3. Выберите "Deploy from GitHub repo"
# 4. Подключите ваш GitHub репозиторий
```

### Шаг 2: Добавление PostgreSQL

```bash
# 1. В проекте нажмите "New"
# 2. Выберите "Database" → "PostgreSQL"
# 3. Railway автоматически создаст DATABASE_URL
```

### Шаг 3: Настройка Environment Variables

В Railway Dashboard → Variables:

```bash
# NextAuth
NEXTAUTH_URL=${{RAILWAY_PUBLIC_DOMAIN}}
NEXTAUTH_SECRET=[GENERATE]

# Security
IP_HASH_SALT=[GENERATE]

# Rate Limiting
UPSTASH_REDIS_REST_URL=[YOUR-URL]
UPSTASH_REDIS_REST_TOKEN=[YOUR-TOKEN]

# Email
RESEND_API_KEY=[YOUR-KEY]

# Stripe
STRIPE_SECRET_KEY=[YOUR-KEY]
STRIPE_PRICE_ID=[YOUR-PRICE-ID]
STRIPE_WEBHOOK_SECRET=[YOUR-SECRET]
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=[YOUR-KEY]

# App Config
NEXT_PUBLIC_APP_URL=${{RAILWAY_PUBLIC_DOMAIN}}
```

### Шаг 4: Деплой

```bash
# Railway автоматически деплоит при push в main
git push origin main

# Или используйте Railway CLI
npm i -g @railway/cli
railway login
railway up
```

---

## 🎯 Вариант 3: DigitalOcean App Platform

### Преимущества
- ✅ Предсказуемые цены
- ✅ Хорошая производительность
- ✅ Managed PostgreSQL

### Шаг 1: Создание приложения

```bash
# 1. Зарегистрируйтесь на https://digitalocean.com
# 2. Перейдите в App Platform
# 3. Создайте новое приложение из GitHub
```

### Шаг 2: Настройка

```yaml
# app.yaml
name: link-manager
services:
  - name: web
    github:
      repo: your-username/link-manager
      branch: main
    build_command: npm run build
    run_command: npm start
    environment_slug: node-js
    instance_count: 1
    instance_size_slug: basic-xxs
    envs:
      - key: DATABASE_URL
        scope: RUN_TIME
        value: ${db.DATABASE_URL}
      - key: NEXTAUTH_URL
        scope: RUN_TIME
        value: ${APP_URL}
      # ... остальные переменные

databases:
  - name: db
    engine: PG
    version: "14"
```

---

## 🔧 Настройка внешних сервисов

### 1. Upstash Redis

```bash
# 1. Перейдите на https://upstash.com
# 2. Создайте аккаунт
# 3. Нажмите "Create Database"
# 4. Выберите регион (ближайший к вашим пользователям)
# 5. Выберите тип: "Regional" (бесплатно до 10K команд/день)
# 6. Скопируйте:
#    - UPSTASH_REDIS_REST_URL
#    - UPSTASH_REDIS_REST_TOKEN
```

### 2. Resend Email

```bash
# 1. Перейдите на https://resend.com
# 2. Создайте аккаунт
# 3. Добавьте домен:
#    - Settings → Domains → Add Domain
#    - Введите ваш домен (например: linkmanager.app)
#    - Добавьте DNS записи у регистратора:
#      Type: TXT
#      Name: resend._domainkey
#      Value: [предоставленное значение]
# 4. Дождитесь верификации (5-30 минут)
# 5. Создайте API ключ:
#    - API Keys → Create API Key
#    - Скопируйте RESEND_API_KEY
# 6. Обновите email адреса в src/lib/email.ts:
#    from: 'Link Manager <noreply@yourdomain.com>'
```

### 3. Stripe Payment

```bash
# 1. Перейдите на https://stripe.com
# 2. Создайте аккаунт
# 3. Активируйте аккаунт (заполните информацию о компании)

# 4. Создайте продукт:
#    - Products → Add Product
#    - Name: "Pro Plan"
#    - Description: "Unlimited links, analytics, customization"
#    - Pricing: $5.00 USD / month (recurring)
#    - Нажмите "Save product"
#    - Скопируйте Price ID (начинается с price_)

# 5. Получите API ключи:
#    - Developers → API keys
#    - Скопируйте:
#      - Publishable key (pk_live_...)
#      - Secret key (sk_live_...)

# 6. Настройте Webhook:
#    - Developers → Webhooks → Add endpoint
#    - Endpoint URL: https://yourdomain.com/api/stripe/webhook
#    - Events to send:
#      ✓ checkout.session.completed
#      ✓ customer.subscription.updated
#      ✓ customer.subscription.deleted
#      ✓ invoice.payment_failed
#    - Нажмите "Add endpoint"
#    - Скопируйте Signing secret (whsec_...)

# 7. Добавьте все ключи в environment variables
```

### 4. Sentry (Опционально)

```bash
# 1. Перейдите на https://sentry.io
# 2. Создайте аккаунт
# 3. Создайте новый проект:
#    - Platform: Next.js
#    - Alert frequency: Default
# 4. Скопируйте DSN
# 5. Добавьте в environment variables:
#    NEXT_PUBLIC_SENTRY_DSN="https://...@sentry.io/..."
```

---

## ✅ Чеклист после деплоя

### Базовая проверка
- [ ] Сайт открывается по домену
- [ ] SSL сертификат работает (https://)
- [ ] Главная страница загружается
- [ ] Pricing страница отображается корректно

### Регистрация и аутентификация
- [ ] Регистрация нового пользователя работает
- [ ] Verification email приходит
- [ ] Клик по ссылке верификации работает
- [ ] Логин с верифицированным аккаунтом работает
- [ ] Forgot password отправляет email
- [ ] Reset password работает

### Dashboard
- [ ] Dashboard загружается
- [ ] Добавление ссылки работает
- [ ] Drag & drop работает
- [ ] Редактирование ссылки работает
- [ ] Удаление ссылки работает
- [ ] Блокировка 4-й ссылки для Free работает

### Stripe
- [ ] Кнопка "Upgrade to Pro" работает
- [ ] Checkout страница открывается
- [ ] Тестовая оплата проходит (4242 4242 4242 4242)
- [ ] Webhook получен (проверьте Stripe Dashboard → Webhooks)
- [ ] План обновлен на Pro
- [ ] Разблокированы Pro функции
- [ ] Billing portal открывается

### Analytics
- [ ] Analytics заблокирована для Free
- [ ] Analytics доступна для Pro
- [ ] Клики отслеживаются
- [ ] Графики отображаются

### GDPR
- [ ] Экспорт данных скачивает JSON
- [ ] Удаление аккаунта работает
- [ ] Privacy Policy доступна
- [ ] Terms доступны

### Rate Limiting
- [ ] 6+ попыток логина блокируются
- [ ] Сообщение об ошибке корректное
- [ ] Через 15 минут доступ восстанавливается

### Sentry (если настроен)
- [ ] Ошибки попадают в Sentry
- [ ] Source maps загружены
- [ ] Breadcrumbs работают

---

## 🐛 Troubleshooting

### Проблема: "Database connection failed"
```bash
# Проверьте DATABASE_URL
# Убедитесь что:
# 1. База данных запущена
# 2. IP адрес Vercel добавлен в whitelist (для Supabase/Neon)
# 3. SSL mode правильный (?sslmode=require)
```

### Проблема: "NEXTAUTH_SECRET is not set"
```bash
# Сгенерируйте новый секрет:
openssl rand -base64 32

# Добавьте в Vercel:
vercel env add NEXTAUTH_SECRET production
```

### Проблема: Stripe webhook не работает
```bash
# 1. Проверьте URL webhook в Stripe Dashboard
# 2. Убедитесь что STRIPE_WEBHOOK_SECRET правильный
# 3. Проверьте логи в Stripe Dashboard → Webhooks → [ваш endpoint]
# 4. Проверьте что endpoint доступен:
curl https://yourdomain.com/api/stripe/webhook
```

### Проблема: Email не отправляются
```bash
# 1. Проверьте RESEND_API_KEY
# 2. Убедитесь что домен верифицирован в Resend
# 3. Проверьте from: адрес в src/lib/email.ts
# 4. Проверьте логи в Resend Dashboard
```

### Проблема: Rate limiting не работает
```bash
# 1. Проверьте UPSTASH_REDIS_REST_URL и TOKEN
# 2. Проверьте что Redis база активна в Upstash
# 3. В development используется in-memory fallback (это нормально)
```

---

## 📊 Мониторинг

### Vercel Analytics
```bash
# Включите в Vercel Dashboard:
# Settings → Analytics → Enable

# Доступные метрики:
# - Page views
# - Unique visitors
# - Top pages
# - Top referrers
# - Devices
# - Browsers
```

### Sentry Performance
```bash
# Проверяйте:
# - Error rate
# - Response time
# - Throughput
# - Apdex score

# Настройте алерты:
# Alerts → Create Alert Rule
# - Error rate > 1%
# - Response time > 3s
```

### Upstash Monitoring
```bash
# Проверяйте в Dashboard:
# - Commands per second
# - Memory usage
# - Hit rate
```

### Stripe Dashboard
```bash
# Мониторьте:
# - Successful payments
# - Failed payments
# - MRR (Monthly Recurring Revenue)
# - Churn rate
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions (Рекомендуется)

Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          NEXTAUTH_SECRET: ${{ secrets.NEXTAUTH_SECRET }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 📈 Post-Launch Checklist

### День 1
- [ ] Мониторинг ошибок в Sentry
- [ ] Проверка всех функций
- [ ] Ответы на вопросы пользователей

### Неделя 1
- [ ] Анализ метрик (регистрации, конверсия)
- [ ] Сбор обратной связи
- [ ] Исправление критичных багов
- [ ] Оптимизация производительности

### Месяц 1
- [ ] A/B тестирование pricing
- [ ] Улучшение конверсии Free → Pro
- [ ] Добавление новых функций
- [ ] Масштабирование инфраструктуры

---

## 🎉 Готово!

Ваш проект успешно задеплоен и готов к использованию!

**Следующие шаги:**
1. Протестируйте все функции
2. Настройте мониторинг
3. Запустите маркетинг
4. Собирайте обратную связь
5. Итерируйте и улучшайте

Удачи с запуском! 🚀
