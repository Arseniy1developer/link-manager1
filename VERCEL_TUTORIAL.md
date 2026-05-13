# 🚀 Vercel Deploy - Пошаговый туториал

**Самый популярный хостинг для Next.js!**

---

## Шаг 1: Загрузить код на GitHub (5 минут)

### Способ A: Через GitHub Desktop (проще)

1. Скачай GitHub Desktop: https://desktop.github.com
2. Установи и залогинься
3. File → Add Local Repository
4. Выбери `C:\script\link-manager`
5. Нажми "Publish repository"
6. Имя: `link-manager`
7. Нажми "Publish Repository"

### Способ B: Через веб-интерфейс

1. Открой https://github.com/new
2. Repository name: `link-manager`
3. Нажми "Create repository"
4. Нажми "uploading an existing file"
5. Перетащи **ВСЕ файлы** из `C:\script\link-manager`
   - **НЕ загружай:** `node_modules`, `.next`, `.git`
6. Нажми "Commit changes"

---

## Шаг 2: Создать аккаунт на Vercel (2 минуты)

1. Открой https://vercel.com/signup
2. Нажми "Continue with GitHub"
3. Авторизуйся через GitHub
4. Готово!

---

## Шаг 3: Import проекта (3 минуты)

1. Vercel Dashboard → "Add New..." → "Project"
2. Найди репозиторий `link-manager`
3. Нажми "Import"
4. **Framework Preset:** Next.js (должно определиться автоматически)
5. **Root Directory:** `./` (оставь как есть)
6. **Build Command:** `npm run build` (автоматически)
7. **Output Directory:** `.next` (автоматически)
8. Пока **НЕ нажимай Deploy!**

---

## Шаг 4: Настроить Supabase (5 минут)

### Создать базу данных:

1. Открой https://supabase.com
2. Нажми "Start your project"
3. Залогинься через GitHub
4. "New project"
   - Name: `link-manager`
   - Database Password: [сгенерируй сложный]
   - Region: `Europe West (Frankfurt)`
5. Дождись создания (2-3 минуты)
6. Settings → Database → Connection String
7. Выбери **Transaction mode**
8. Скопируй URL (начинается с `postgresql://`)

---

## Шаг 5: Генерация секретов (2 минуты)

Открой PowerShell:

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

Скопируй оба значения!

---

## Шаг 6: Environment Variables в Vercel (5 минут)

На странице Import проекта → "Environment Variables"

Добавь эти переменные для **Production**:

```
DATABASE_URL
Значение: postgresql://postgres.[PROJECT]:[PASSWORD]@...

NEXTAUTH_URL
Значение: https://your-project.vercel.app
(пока оставь так, обновим после деплоя)

NEXTAUTH_SECRET
Значение: [твой сгенерированный секрет]

IP_HASH_SALT
Значение: [твой сгенерированный salt]

NEXT_PUBLIC_APP_URL
Значение: https://your-project.vercel.app
(пока оставь так, обновим после деплоя)
```

**Опционально - Email (Gmail):**
```
GMAIL_USER
Значение: your-email@gmail.com

GMAIL_APP_PASSWORD
Значение: your-app-password

EMAIL_FROM
Значение: Link Manager <your-email@gmail.com>
```

**Оставь пустыми:**
```
STRIPE_SECRET_KEY
(оставь пустым)

STRIPE_PRICE_ID
(оставь пустым)

STRIPE_WEBHOOK_SECRET
(оставь пустым)

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
(оставь пустым)

NEXT_PUBLIC_SENTRY_DSN
(оставь пустым)
```

---

## Шаг 7: Deploy! (3 минуты)

1. Нажми "Deploy"
2. Дождись завершения (2-3 минуты)
3. Vercel покажет URL: `https://link-manager-xxx.vercel.app`
4. **Скопируй этот URL!**

---

## Шаг 8: Обновить URLs (2 минуты)

1. Vercel Dashboard → Твой проект → Settings → Environment Variables
2. Найди `NEXTAUTH_URL`
3. Нажми "Edit"
4. Замени на твой реальный URL: `https://link-manager-xxx.vercel.app`
5. Сохрани
6. Найди `NEXT_PUBLIC_APP_URL`
7. Нажми "Edit"
8. Замени на твой реальный URL: `https://link-manager-xxx.vercel.app`
9. Сохрани
10. Нажми "Redeploy" (справа сверху)

---

## Шаг 9: Миграция базы данных (2 минуты)

Открой PowerShell:

```powershell
cd C:\script\link-manager

# Создай .env файл
@"
DATABASE_URL="postgresql://postgres.[PROJECT]:[PASSWORD]@..."
"@ | Out-File -FilePath .env -Encoding utf8

# Примени миграции
npx prisma db push

# Проверь
npx prisma studio
```

---

## ✅ Готово!

Твой сайт работает на Vercel!

**URL:** `https://link-manager-xxx.vercel.app`

---

## 🧪 Тестирование (10 минут)

### 1. Регистрация
- Открой сайт
- Нажми "Sign up"
- Зарегистрируйся

**Если настроил Gmail:**
- Проверь inbox
- Кликни на ссылку верификации

**Если НЕ настроил Gmail:**
- Vercel Dashboard → Deployments → Latest → View Function Logs
- Найди "📧 ============ EMAIL ============"
- Скопируй ссылку верификации
- Открой в браузере

### 2. Логин
- Залогинься
- Dashboard открывается

### 3. Ссылки
- Добавь 3 ссылки
- Попробуй добавить 4-ю (должна заблокироваться)
- Drag & drop работает
- Редактирование работает

### 4. Публичный профиль
- Открой `/yourusername`
- Ссылки отображаются
- Клики работают

### 5. Rate Limiting
- Попробуй залогиниться 6 раз с неправильным паролем
- Должна появиться ошибка "Too many attempts"

---

## 🔄 Автоматический деплой

Vercel автоматически деплоит при каждом push в GitHub!

**Если используешь GitHub Desktop:**
1. Внеси изменения в код
2. GitHub Desktop → Commit to main
3. Push origin
4. Vercel автоматически деплоит!

**Если через веб:**
1. GitHub → Твой репозиторий
2. Открой файл
3. Нажми карандаш (Edit)
4. Внеси изменения
5. Commit changes
6. Vercel автоматически деплоит!

---

## 💰 Стоимость

### Vercel Hobby (Free)
- ✅ 100GB bandwidth/месяц
- ✅ Unlimited deployments
- ✅ Automatic SSL
- ✅ Global CDN
- ✅ Serverless functions

**Достаточно для 1000+ пользователей!**

### Supabase Free
- ✅ 500MB database
- ✅ 2GB storage
- ✅ 50,000 MAU

**Достаточно для 10,000+ пользователей!**

**Итого:** $0/месяц

---

## 🎯 Кастомный домен (Опционально)

### Если хочешь свой домен:

1. Купи домен (например на Namecheap)
2. Vercel Dashboard → Settings → Domains
3. Нажми "Add"
4. Введи домен: `linkmanager.app`
5. Добавь DNS записи у регистратора:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
6. Дождись верификации (5-10 минут)
7. Обновi `NEXTAUTH_URL` и `NEXT_PUBLIC_APP_URL`

---

## 🐛 Troubleshooting

### Проблема: Build failed

**Решение:**
1. Vercel Dashboard → Deployments → Latest → View Build Logs
2. Найди ошибку
3. Исправь в коде
4. Push на GitHub
5. Vercel автоматически попробует снова

### Проблема: Database connection failed

**Решение:**
1. Проверь `DATABASE_URL` в Vercel
2. Убедись что миграции применены (`npx prisma db push`)
3. Проверь что Supabase база запущена

### Проблема: Email не отправляются

**Решение:**
1. Vercel Dashboard → Deployments → Latest → View Function Logs
2. Найди "📧 Email would be sent to:"
3. Скопируй ссылку и отправь пользователю

### Проблема: Rate limiting не работает

**Решение:**
- In-memory rate limiting работает только в рамках одного serverless function
- Это нормально для Free Tier
- Когда появятся деньги, добавь Upstash Redis

---

## 📊 Мониторинг

### Vercel Analytics (Опционально)

1. Vercel Dashboard → Analytics
2. Нажми "Enable"
3. Бесплатно до 100K requests/месяц

**Метрики:**
- Page views
- Unique visitors
- Top pages
- Performance

---

## ✅ Чеклист

- [ ] Код загружен на GitHub
- [ ] Supabase база создана
- [ ] Секреты сгенерированы
- [ ] Environment variables добавлены в Vercel
- [ ] Проект задеплоен
- [ ] URLs обновлены
- [ ] Миграции применены
- [ ] Сайт протестирован
- [ ] Все работает!

---

## 🎉 Поздравляю!

Твой SaaS запущен на Vercel!

**Стоимость:** $0/месяц  
**Время:** 20-30 минут  
**Готово к рынку:** ✅

**Удачи с первыми пользователями! 🚀**

---

**Создано:** 2026-05-13  
**Платформа:** Vercel + Supabase  
**Сложность:** ⭐⭐ Средняя
