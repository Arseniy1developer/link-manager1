# 📧 Настройка Gmail для отправки email (БЕСПЛАТНО)

**Используй свой Gmail аккаунт - никаких регистраций на сторонних сервисах!**

---

## 🎯 Вариант 1: Gmail SMTP (Рекомендуется)

### Шаг 1: Включить 2FA в Google (если еще не включено)

1. Открой https://myaccount.google.com/security
2. Найди "2-Step Verification"
3. Нажми "Get Started"
4. Следуй инструкциям

### Шаг 2: Создать App Password

1. Открой https://myaccount.google.com/apppasswords
2. Если не видишь эту страницу - сначала включи 2FA (шаг 1)
3. В поле "Select app" выбери "Mail"
4. В поле "Select device" выбери "Other (Custom name)"
5. Введи: `Link Manager`
6. Нажми "Generate"
7. **СКОПИРУЙ 16-значный пароль** (например: `abcd efgh ijkl mnop`)

### Шаг 3: Добавить в Vercel

Vercel Dashboard → Settings → Environment Variables

```bash
# Gmail SMTP
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="abcdefghijklmnop"  # без пробелов!
EMAIL_FROM="Link Manager <your-email@gmail.com>"
```

### Готово! 🎉

Gmail бесплатно отправляет:
- **500 emails/день** (достаточно для старта)
- Без брендинга
- Надежная доставка

---

## 🎯 Вариант 2: Без email (Совсем бесплатно)

Если не хочешь настраивать Gmail - просто **не добавляй** `GMAIL_USER` и `GMAIL_APP_PASSWORD`.

### Что будет:
- Email ссылки будут **логироваться в консоль Vercel**
- Ты сможешь копировать их и отправлять пользователям вручную

### Как использовать:

1. Пользователь регистрируется
2. Открой Vercel Dashboard → Logs → Functions
3. Найди строку:
   ```
   📧 ============ EMAIL ============
   To: user@example.com
   Subject: Verify Your Email Address
   Content: <html>...
   ```
4. Скопируй ссылку из Content
5. Отправь пользователю (Telegram, WhatsApp, etc)

**Идеально для первых 10-20 пользователей!**

---

## 🎯 Вариант 3: Другие бесплатные сервисы

### SendGrid (100 emails/день бесплатно)
1. Зарегистрируйся на https://sendgrid.com
2. Создай API ключ
3. Используй их SMTP:
   ```bash
   GMAIL_USER="apikey"
   GMAIL_APP_PASSWORD="SG.xxxxxx"
   ```

### Mailgun (100 emails/день бесплатно)
1. Зарегистрируйся на https://mailgun.com
2. Получи SMTP credentials
3. Добавь в Vercel

### Postmark (100 emails/месяц бесплатно)
1. Зарегистрируйся на https://postmarkapp.com
2. Получи SMTP token
3. Добавь в Vercel

---

## ⚙️ Обновленный .env.example

```bash
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="your-secret"

# Security
IP_HASH_SALT="your-salt"

# Email (Gmail SMTP) - OPTIONAL
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="your-app-password"
EMAIL_FROM="Link Manager <your-email@gmail.com>"

# App Config
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
```

---

## 🧪 Тестирование

### С Gmail:
1. Зарегистрируйся на сайте
2. Проверь свой Gmail inbox
3. Кликни на ссылку верификации

### Без Gmail:
1. Зарегистрируйся на сайте
2. Открой Vercel → Logs
3. Найди ссылку верификации в логах
4. Скопируй и открой в браузере

---

## 💡 Рекомендации

### Для первых 10-20 пользователей:
- **Вариант 2** (без email) - просто копируй ссылки из логов

### Для 20-100 пользователей:
- **Вариант 1** (Gmail) - настрой за 5 минут

### Для 100+ пользователей:
- **SendGrid/Mailgun** - более надежно для масштаба

---

## 🔒 Безопасность

### Gmail App Password:
- ✅ Безопасно - это не твой основной пароль
- ✅ Можно отозвать в любой момент
- ✅ Работает только для SMTP
- ✅ Не дает доступ к твоему аккаунту

### Что НЕ делать:
- ❌ Не используй основной пароль Gmail
- ❌ Не отключай 2FA после создания App Password
- ❌ Не делись App Password с другими

---

## 🎉 Готово!

Выбери вариант который тебе подходит и запускай!

**Рекомендую:** Начни с Варианта 2 (без email), а когда появятся первые пользователи - настрой Gmail за 5 минут.

---

**Создано:** 2026-05-13  
**Время настройки:** 5 минут (Gmail) или 0 минут (без email)  
**Стоимость:** $0
