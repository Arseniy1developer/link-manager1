# 🚀 Запуск через Railway БЕЗ командной строки

**Самый простой способ - через браузер!**

---

## Шаг 1: Загрузить код на GitHub (5 минут)

### Вариант A: Через GitHub Desktop (проще)

1. Скачай GitHub Desktop: https://desktop.github.com
2. Установи и залогинься
3. File → Add Local Repository
4. Выбери `C:\script\link-manager`
5. Нажми "Publish repository"
6. Имя: `link-manager`
7. Сними галочку "Keep this code private" (или оставь)
8. Нажми "Publish Repository"

**Готово!** Код на GitHub!

### Вариант B: Через ZIP (еще проще)

1. Открой https://github.com/new
2. Имя репозитория: `link-manager`
3. Нажми "Create repository"
4. Нажми "uploading an existing file"
5. Перетащи ВСЕ файлы из `C:\script\link-manager` (кроме node_modules)
6. Нажми "Commit changes"

**Готово!** Код на GitHub!

---

## Шаг 2: Создать проект на Railway (3 минуты)

1. Открой https://railway.app/new
2. Нажми "Deploy from GitHub repo"
3. Выбери репозиторий `link-manager`
4. Нажми "Deploy Now"

Railway начнет деплой!

---

## Шаг 3: Добавить PostgreSQL (1 минута)

1. В проекте нажми "New" (справа сверху)
2. Выбери "Database"
3. Выбери "Add PostgreSQL"
4. Дождись создания

---

## Шаг 4: Добавить переменные (5 минут)

1. Кликни на сервис `link-manager`
2. Вкладка "Variables"
3. Нажми "New Variable"

Добавь эти переменные:

```
NEXTAUTH_SECRET
Значение: [сгенерируй ниже]

IP_HASH_SALT
Значение: [сгенерируй ниже]

NEXTAUTH_URL
Значение: ${{RAILWAY_PUBLIC_DOMAIN}}

NEXT_PUBLIC_APP_URL
Значение: ${{RAILWAY_PUBLIC_DOMAIN}}

DATABASE_URL
Значение: ${{Postgres.DATABASE_URL}}
```

### Генерация секретов:

Открой PowerShell и выполни:

```powershell
# NEXTAUTH_SECRET
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
Write-Host ([Convert]::ToBase64String($bytes))

# IP_HASH_SALT
$bytes2 = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes2)
Write-Host ([Convert]::ToBase64String($bytes2))
```

Скопируй оба значения и вставь в Railway.

---

## Шаг 5: Миграция базы (2 минуты)

1. В Railway кликни на PostgreSQL сервис
2. Вкладка "Variables"
3. Скопируй значение `DATABASE_URL`

Открой PowerShell:

```powershell
cd C:\script\link-manager

# Создай .env файл
@"
DATABASE_URL="скопированное значение"
"@ | Out-File -FilePath .env -Encoding utf8

# Примени миграции
npx prisma db push
```

---

## Шаг 6: Получить URL (1 минута)

1. В Railway кликни на сервис `link-manager`
2. Вкладка "Settings"
3. Найди "Public Networking"
4. Нажми "Generate Domain"
5. Скопируй URL

**Открой URL в браузере - сайт работает!** 🎉

---

## ✅ Готово!

Твой сайт запущен на Railway!

**URL:** `https://link-manager-production.up.railway.app`

**Стоимость:** $0/месяц (до 1000 пользователей)

---

## 🧪 Протестируй:

1. Открой сайт
2. Зарегистрируйся
3. Проверь что все работает

**Email ссылки** будут в Railway → Deployments → View Logs

---

**Время:** 15-20 минут  
**Сложность:** Легко  
**Стоимость:** $0
