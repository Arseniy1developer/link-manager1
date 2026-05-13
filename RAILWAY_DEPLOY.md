# 🚂 Railway - Чеклист запуска за 15 минут

**Самый простой способ запустить проект с $0!**

---

## ✅ Что получишь

- ✅ Хостинг Next.js приложения
- ✅ PostgreSQL база данных (встроенная!)
- ✅ Автоматический деплой из GitHub
- ✅ SSL сертификаты
- ✅ $5 бесплатно каждый месяц

**Стоимость:** $0/месяц до 1000 пользователей

---

## 📋 Пошаговая инструкция

### ☑️ Шаг 1: Подготовка GitHub (2 минуты)

1. [ ] Открыть https://github.com
2. [ ] Создать новый репозиторий `link-manager`
3. [ ] Загрузить код:

```powershell
cd C:\script\link-manager

# Инициализировать git (если еще не сделано)
git init

# Добавить все файлы
git add .

# Коммит
git commit -m "Initial commit"

# Добавить remote
git remote add origin https://github.com/YOUR-USERNAME/link-manager.git

# Push
git push -u origin main
```

---

### ☑️ Шаг 2: Создать проект на Railway (3 минуты)

1. [ ] Открыть https://railway.app
2. [ ] Нажать "Start a New Project"
3. [ ] Выбрать "Deploy from GitHub repo"
4. [ ] Авторизоваться через GitHub
5. [ ] Выбрать репозиторий `link-manager`
6. [ ] Нажать "Deploy Now"

Railway начнет деплой (займет 2-3 минуты)

---

### ☑️ Шаг 3: Добавить PostgreSQL (1 минута)

1. [ ] В проекте нажать "New" (правый верхний угол)
2. [ ] Выбрать "Database"
3. [ ] Выбрать "Add PostgreSQL"
4. [ ] Дождаться создания (30 секунд)

Railway автоматически создаст переменную `DATABASE_URL`!

---

### ☑️ Шаг 4: Генерация секретов (2 минуты)

Открыть PowerShell:

```powershell
# NEXTAUTH_SECRET
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$secret1 = [Convert]::ToBase64String($bytes)
Write-Host "NEXTAUTH_SECRET=$secret1"

# IP_HASH_SALT
$bytes2 = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes2)
$secret2 = [Convert]::ToBase64String($bytes2)
Write-Host "IP_HASH_SALT=$secret2"
```

1. [ ] Скопировать `NEXTAUTH_SECRET`
2. [ ] Скопировать `IP_HASH_SALT`

---

### ☑️ Шаг 5: Environment Variables (5 минут)

В Railway Dashboard → Выбрать сервис `link-manager` → Variables

Добавить переменные:

```bash
# Database (уже создана автоматически)
DATABASE_URL=${{Postgres.DATABASE_URL}}

# NextAuth
NEXTAUTH_URL=${{RAILWAY_PUBLIC_DOMAIN}}
NEXTAUTH_SECRET="[твой секрет из шага 4]"

# Security
IP_HASH_SALT="[твой salt из шага 4]"

# App Config
NEXT_PUBLIC_APP_URL=${{RAILWAY_PUBLIC_DOMAIN}}
```

**Опционально - Email (Gmail):**
```bash
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="your-app-password"
EMAIL_FROM="Link Manager <your-email@gmail.com>"
```

**Оставить пустыми:**
```bash
STRIPE_SECRET_KEY=""
STRIPE_PRICE_ID=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
NEXT_PUBLIC_SENTRY_DSN=""
```

1. [ ] Добавить все переменные
2. [ ] Нажать "Deploy" (Railway автоматически редеплоит)

---

### ☑️ Шаг 6: Миграция базы данных (2 минуты)

Получить DATABASE_URL из Railway:

1. [ ] Railway Dashboard → PostgreSQL сервис → Variables
2. [ ] Скопировать `DATABASE_URL`

Локально применить миграции:

```powershell
# Создать .env файл
@"
DATABASE_URL="postgresql://postgres:..."
"@ | Out-File -FilePath .env -Encoding utf8

# Применить миграции
npx prisma db push

# Проверить
npx prisma studio
```

1. [ ] Миграции применены
2. [ ] Таблицы созданы

---

### ☑️ Шаг 7: Получить URL и протестировать (1 минута)

1. [ ] Railway Dashboard → Сервис `link-manager` → Settings
2. [ ] Найти "Public Networking"
3. [ ] Нажать "Generate Domain"
4. [ ] Скопировать URL (например: `link-manager-production.up.railway.app`)
5. [ ] Открыть в браузере

**Сайт работает! 🎉**

---

### ☑️ Шаг 8: Настроить кастомный домен (Опционально)

1. [ ] Railway Dashboard → Settings → Domains
2. [ ] Нажать "Custom Domain"
3. [ ] Ввести домен (например: `linkmanager.app`)
4. [ ] Добавить CNAME запись у регистратора:
   ```
   Type: CNAME
   Name: @
   Value: [предоставленное Railway значение]
   ```
5. [ ] Дождаться верификации (5-10 минут)
6. [ ] Обновить `NEXTAUTH_URL` и `NEXT_PUBLIC_APP_URL`

---

## 🧪 Тестирование (10 минут)

### Регистрация
1. [ ] Открыть сайт
2. [ ] Нажать "Sign up"
3. [ ] Зарегистрироваться

**Если настроил Gmail:**
- [ ] Проверить inbox
- [ ] Кликнуть на ссылку верификации

**Если НЕ настроил Gmail:**
- [ ] Railway Dashboard → Deployments → Latest → View Logs
- [ ] Найти "📧 ============ EMAIL ============"
- [ ] Скопировать ссылку верификации
- [ ] Открыть в браузере

### Логин
1. [ ] Залогиниться
2. [ ] Dashboard открывается

### Ссылки
1. [ ] Добавить 3 ссылки
2. [ ] Попробовать добавить 4-ю (должна заблокироваться)
3. [ ] Drag & drop работает
4. [ ] Редактирование работает
5. [ ] Удаление работает

### Публичный профиль
1. [ ] Открыть `/yourusername`
2. [ ] Ссылки отображаются
3. [ ] Клики работают

### Rate Limiting
1. [ ] Попробовать залогиниться 6 раз с неправильным паролем
2. [ ] Должна появиться ошибка "Too many attempts"

### GDPR
1. [ ] Settings → Data & Privacy
2. [ ] Export Data → скачивается JSON
3. [ ] Delete Account → работает

---

## 🔄 Автоматический деплой

Railway автоматически деплоит при каждом push в main!

```powershell
# Внести изменения
git add .
git commit -m "Update feature"
git push

# Railway автоматически деплоит!
```

Проверить статус:
- Railway Dashboard → Deployments

---

## 💰 Стоимость

### Free Tier ($5/месяц бесплатно)

**Что входит:**
- Хостинг Next.js
- PostgreSQL база
- Unlimited deployments
- SSL сертификаты

**Лимиты:**
- $5 usage credits/месяц
- Достаточно для:
  - 500-1000 активных пользователей
  - 10,000-50,000 requests/месяц
  - 1GB PostgreSQL

**Когда закончатся $5:**
- Railway попросит добавить карту
- Платишь только за использование
- ~$5-10/месяц для 1000-5000 пользователей

---

## 📊 Мониторинг

### Railway Dashboard

**Metrics:**
- CPU usage
- Memory usage
- Network traffic
- Database size

**Logs:**
- Real-time logs
- Error tracking
- Request logs

**Alerts:**
- Email уведомления
- Slack интеграция

---

## 🐛 Troubleshooting

### Проблема: Build failed

**Решение:**
1. Проверить логи: Railway Dashboard → Deployments → View Logs
2. Убедиться что все зависимости установлены
3. Проверить что `npm run build` работает локально

### Проблема: Database connection failed

**Решение:**
1. Проверить что PostgreSQL сервис запущен
2. Проверить что `DATABASE_URL` правильный
3. Убедиться что миграции применены

### Проблема: Environment variables не работают

**Решение:**
1. Проверить что все переменные добавлены
2. Нажать "Redeploy" после добавления переменных
3. Проверить что используешь `${{RAILWAY_PUBLIC_DOMAIN}}`

### Проблема: Email не отправляются

**Решение:**
1. Проверить логи: Railway Dashboard → View Logs
2. Найти "📧 Email would be sent to:"
3. Скопировать ссылку и отправить пользователю

---

## 🎯 Следующие шаги

### После запуска:

1. [ ] Протестировать все функции
2. [ ] Пригласить первых пользователей
3. [ ] Мониторить метрики в Railway Dashboard
4. [ ] Собирать feedback

### Когда появятся деньги:

1. [ ] Добавить карту в Railway (для масштабирования)
2. [ ] Настроить Stripe для Pro плана
3. [ ] Добавить кастомный домен
4. [ ] Настроить email сервис (если еще не сделано)

---

## 💡 Советы

### Оптимизация стоимости:

1. **Используй Railway Metrics** - мониторь usage
2. **Оптимизируй запросы** - меньше запросов = меньше стоимость
3. **Кеширование** - используй Redis когда появятся деньги
4. **Масштабируй постепенно** - не переплачивай заранее

### Безопасность:

1. **Регулярно обновляй зависимости** - `npm update`
2. **Мониторь логи** - проверяй на подозрительную активность
3. **Бэкапы базы** - Railway делает автоматически
4. **Секреты** - никогда не коммить в Git

---

## ✅ Готово!

Твой проект запущен на Railway!

**Что работает:**
- ✅ Хостинг Next.js
- ✅ PostgreSQL база
- ✅ Автоматический деплой
- ✅ SSL сертификаты
- ✅ Полная безопасность

**Стоимость:** $0/месяц до 1000 пользователей

**URL:** `https://link-manager-production.up.railway.app`

---

## 🎉 Поздравляю!

Ты запустил полноценный SaaS с нулевым бюджетом!

**Удачи с первыми пользователями! 🚀**

---

**Создано:** 2026-05-13  
**Платформа:** Railway  
**Время:** 15 минут  
**Стоимость:** $0/месяц  
**Сложность:** ⭐ Очень просто
