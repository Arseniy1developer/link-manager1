# 🎯 ЗАГРУЗКА НА GITHUB ЗА 2 МИНУТЫ

**Самый простой способ БЕЗ Git!**

---

## Шаг 1: Создать репозиторий (30 секунд)

1. Открой https://github.com/new
2. Repository name: `link-manager`
3. Public или Private - без разницы
4. **НЕ СТАВЬ** галочку "Add a README file"
5. Нажми "Create repository"

---

## Шаг 2: Загрузить файлы (1 минута)

На странице нового репозитория:

1. Нажми "uploading an existing file"
2. Открой папку `C:\script\link-manager`
3. Выдели **ВСЕ файлы и папки** (Ctrl+A)
4. **КРОМЕ:**
   - `node_modules` (не загружай!)
   - `.next` (не загружай!)
   - `.git` (если есть)
5. Перетащи все остальное в окно браузера
6. Подожди загрузки (1-2 минуты)
7. Внизу нажми "Commit changes"

---

## ✅ Готово!

Код на GitHub: https://github.com/Arseniy1developer/link-manager

---

## Шаг 3: Deploy на Railway (5 минут)

1. Открой https://railway.app/new
2. Нажми "Deploy from GitHub repo"
3. Выбери `link-manager`
4. Нажми "Deploy Now"

Railway начнет деплой!

---

## Шаг 4: Добавить PostgreSQL (1 минута)

1. В проекте нажми "New"
2. Database → PostgreSQL
3. Дождись создания

---

## Шаг 5: Environment Variables (3 минуты)

Кликни на сервис `link-manager` → Variables

Добавь:

```
DATABASE_URL
Значение: ${{Postgres.DATABASE_URL}}

NEXTAUTH_URL
Значение: ${{RAILWAY_PUBLIC_DOMAIN}}

NEXTAUTH_SECRET
Значение: [сгенерируй ниже]

IP_HASH_SALT
Значение: [сгенерируй ниже]

NEXT_PUBLIC_APP_URL
Значение: ${{RAILWAY_PUBLIC_DOMAIN}}
```

### Генерация секретов (PowerShell):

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

Скопируй оба значения.

---

## Шаг 6: Миграция базы (2 минуты)

1. Railway → PostgreSQL → Variables
2. Скопируй `DATABASE_URL`

PowerShell:
```powershell
cd C:\script\link-manager

$env:DATABASE_URL="скопированное значение"
npx prisma db push
```

---

## Шаг 7: Получить URL (30 секунд)

1. Railway → Сервис `link-manager` → Settings
2. Public Networking → Generate Domain
3. Скопируй URL

**Открой URL - сайт работает!** 🎉

---

## ✅ ГОТОВО!

**Время:** 10-15 минут  
**Стоимость:** $0/месяц

---

## 🆘 Если что-то не работает

Напиши мне и я помогу!
