# 🚀 Альтернативы Vercel для бесплатного хостинга

**Все варианты - полностью бесплатные для старта!**

---

## 🏆 Топ-3 рекомендации

### 1. Netlify (Самый простой)

**Free Tier:**
- ✅ 100GB bandwidth/месяц
- ✅ Unlimited sites
- ✅ Automatic SSL
- ✅ Global CDN
- ✅ Serverless functions (125K requests/месяц)

**Плюсы:**
- Проще чем Vercel
- Отличная документация
- Быстрый деплой

**Минусы:**
- Serverless functions ограничены (но достаточно для старта)

**Как деплоить:**
```bash
# Установить Netlify CLI
npm i -g netlify-cli

# Логин
netlify login

# Деплой
netlify deploy --prod
```

**Время настройки:** 15 минут

---

### 2. Railway (Самый мощный)

**Free Tier:**
- ✅ $5 бесплатно каждый месяц
- ✅ Встроенная PostgreSQL
- ✅ Automatic deployments
- ✅ Unlimited bandwidth

**Плюсы:**
- Встроенная база данных (не нужен Supabase!)
- Очень простая настройка
- Отличная производительность

**Минусы:**
- $5/месяц хватит на ~500-1000 пользователей
- После $5 нужно платить

**Как деплоить:**
```bash
# 1. Зарегистрироваться на https://railway.app
# 2. Создать проект из GitHub
# 3. Добавить PostgreSQL сервис
# 4. Настроить environment variables
# 5. Deploy автоматически!
```

**Время настройки:** 10 минут

---

### 3. Render (Золотая середина)

**Free Tier:**
- ✅ Unlimited sites
- ✅ Automatic SSL
- ✅ Global CDN
- ✅ PostgreSQL (90 дней бесплатно, потом $7/мес)

**Плюсы:**
- Очень надежный
- Хорошая производительность
- Простая настройка

**Минусы:**
- Free tier засыпает после 15 минут неактивности
- Первый запрос медленный (cold start)

**Как деплоить:**
```bash
# 1. Зарегистрироваться на https://render.com
# 2. Создать Web Service из GitHub
# 3. Build Command: npm run build
# 4. Start Command: npm start
# 5. Добавить environment variables
```

**Время настройки:** 15 минут

---

## 💎 Другие варианты

### 4. Cloudflare Pages (Очень быстрый)

**Free Tier:**
- ✅ Unlimited bandwidth
- ✅ Unlimited requests
- ✅ Global CDN (самый быстрый!)
- ✅ 500 builds/месяц

**Плюсы:**
- Самый быстрый CDN в мире
- Unlimited bandwidth
- Отличная производительность

**Минусы:**
- Нужна отдельная база данных
- Немного сложнее настроить

**Время настройки:** 20 минут

---

### 5. Fly.io (Для продвинутых)

**Free Tier:**
- ✅ 3 shared-cpu VMs
- ✅ 160GB bandwidth/месяц
- ✅ PostgreSQL (3GB storage)

**Плюсы:**
- Полный контроль
- Можно запускать что угодно
- Хорошая производительность

**Минусы:**
- Сложнее настроить
- Нужно знать Docker

**Время настройки:** 30 минут

---

### 6. Cyclic (Самый простой для новичков)

**Free Tier:**
- ✅ Unlimited apps
- ✅ Automatic deployments
- ✅ Custom domains
- ✅ SSL certificates

**Плюсы:**
- Очень простой
- Быстрый деплой
- Хорошая документация

**Минусы:**
- Меньше функций чем у конкурентов
- Нужна отдельная база данных

**Время настройки:** 10 минут

---

## 📊 Сравнение

| Платформа | Сложность | Bandwidth | Database | Serverless | Рекомендация |
|-----------|-----------|-----------|----------|------------|--------------|
| **Vercel** | ⭐⭐ | 100GB | ❌ | ✅ | Лучший для Next.js |
| **Netlify** | ⭐ | 100GB | ❌ | ✅ | Самый простой |
| **Railway** | ⭐ | Unlimited | ✅ | ✅ | Все в одном |
| **Render** | ⭐⭐ | Unlimited | ✅ | ❌ | Надежный |
| **Cloudflare** | ⭐⭐⭐ | Unlimited | ❌ | ✅ | Самый быстрый |
| **Fly.io** | ⭐⭐⭐⭐ | 160GB | ✅ | ❌ | Для продвинутых |
| **Cyclic** | ⭐ | Unlimited | ❌ | ✅ | Для новичков |

---

## 🎯 Моя рекомендация

### Для тебя лучше всего:

**1. Railway** - если хочешь все в одном месте
- Встроенная PostgreSQL (не нужен Supabase!)
- Очень простая настройка
- $5 бесплатно каждый месяц

**2. Netlify** - если хочешь максимально просто
- Проще чем Vercel
- Хорошая документация
- Быстрый деплой

**3. Render** - если хочешь надежность
- Очень стабильный
- Встроенная PostgreSQL
- Хорошая производительность

---

## 🚀 Пошаговая инструкция для Railway

### Шаг 1: Создать проект (2 минуты)

1. Открой https://railway.app
2. Нажми "Start a New Project"
3. Выбери "Deploy from GitHub repo"
4. Подключи свой GitHub аккаунт
5. Выбери репозиторий `link-manager`

### Шаг 2: Добавить PostgreSQL (1 минута)

1. В проекте нажми "New"
2. Выбери "Database" → "PostgreSQL"
3. Railway автоматически создаст `DATABASE_URL`

### Шаг 3: Environment Variables (5 минут)

В Railway Dashboard → Variables:

```bash
# Database (автоматически создается)
DATABASE_URL=${{Postgres.DATABASE_URL}}

# NextAuth
NEXTAUTH_URL=${{RAILWAY_PUBLIC_DOMAIN}}
NEXTAUTH_SECRET="[твой секрет]"

# Security
IP_HASH_SALT="[твой salt]"

# Email (опционально)
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="your-app-password"
EMAIL_FROM="Link Manager <your-email@gmail.com>"

# App Config
NEXT_PUBLIC_APP_URL=${{RAILWAY_PUBLIC_DOMAIN}}
```

### Шаг 4: Deploy (2 минуты)

Railway автоматически деплоит при push в main!

```bash
git push origin main
```

### Шаг 5: Миграция базы (2 минуты)

```bash
# Получить DATABASE_URL из Railway
railway variables

# Применить миграции
DATABASE_URL="postgresql://..." npx prisma db push
```

### Готово! 🎉

Твой сайт доступен по адресу: `https://link-manager-production.up.railway.app`

---

## 💰 Стоимость

### Railway
- **$0-5/месяц** до 1000 пользователей
- $5 бесплатно каждый месяц
- После $5 - $0.000463/GB-hour

### Netlify
- **$0/месяц** до 1000 пользователей
- Нужен Supabase для базы

### Render
- **$0/месяц** первые 90 дней
- Потом $7/месяц за PostgreSQL

---

## 🎯 Итоговая рекомендация

**Используй Railway!**

**Почему:**
- ✅ Все в одном месте (хостинг + база)
- ✅ Проще чем Vercel
- ✅ $5 бесплатно каждый месяц
- ✅ Автоматический деплой
- ✅ Отличная производительность

**Время настройки:** 10-15 минут  
**Стоимость:** $0/месяц до 1000 пользователей

---

## 📝 Создать инструкцию для Railway?

Хочешь чтобы я создал полный чеклист для деплоя на Railway?

---

**Создано:** 2026-05-13  
**Лучший выбор:** Railway  
**Стоимость:** $0/месяц
