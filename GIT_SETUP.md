# 🔧 Установка Git для Windows

**2 способа: быстрый и без установки**

---

## 🎯 Способ 1: Установить Git (5 минут)

### Скачать и установить:

1. [ ] Открыть https://git-scm.com/download/win
2. [ ] Скачать "64-bit Git for Windows Setup"
3. [ ] Запустить установщик
4. [ ] Нажимать "Next" везде (настройки по умолчанию)
5. [ ] Дождаться установки
6. [ ] Перезапустить PowerShell

### Проверить установку:

```powershell
git --version
# Должно показать: git version 2.x.x
```

### Настроить Git:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

---

## 🎯 Способ 2: Без Git - через GitHub Desktop (3 минуты)

### Установить GitHub Desktop:

1. [ ] Открыть https://desktop.github.com
2. [ ] Скачать "Download for Windows"
3. [ ] Запустить установщик
4. [ ] Залогиниться через GitHub аккаунт

### Загрузить проект:

1. [ ] File → Add Local Repository
2. [ ] Выбрать `C:\script\link-manager`
3. [ ] Нажать "Create Repository"
4. [ ] Написать commit message: "Initial commit"
5. [ ] Нажать "Commit to main"
6. [ ] Нажать "Publish repository"
7. [ ] Выбрать имя: `link-manager`
8. [ ] Нажать "Publish Repository"

**Готово!** Проект на GitHub без командной строки!

---

## 🎯 Способ 3: Без Git - напрямую через Railway (0 минут)

Railway может деплоить БЕЗ GitHub!

### Через Railway CLI:

1. [ ] Установить Railway CLI:
```powershell
npm install -g @railway/cli
```

2. [ ] Залогиниться:
```powershell
railway login
```

3. [ ] Инициализировать проект:
```powershell
cd C:\script\link-manager
railway init
```

4. [ ] Деплой:
```powershell
railway up
```

**Готово!** Проект задеплоен без Git и GitHub!

---

## 🎯 Способ 4: Без Git - ZIP файл на GitHub (2 минуты)

### Загрузить через веб-интерфейс:

1. [ ] Открыть https://github.com/new
2. [ ] Создать репозиторий `link-manager`
3. [ ] Нажать "uploading an existing file"
4. [ ] Создать ZIP архив проекта:

```powershell
cd C:\script
Compress-Archive -Path link-manager -DestinationPath link-manager.zip
```

5. [ ] Перетащить `link-manager.zip` на GitHub
6. [ ] Нажать "Commit changes"

**Готово!** Проект на GitHub!

---

## 📊 Сравнение способов

| Способ | Время | Сложность | Рекомендация |
|--------|-------|-----------|--------------|
| Git CLI | 5 мин | ⭐⭐⭐ | Для продвинутых |
| GitHub Desktop | 3 мин | ⭐ | **Самый простой** |
| Railway CLI | 2 мин | ⭐⭐ | Без GitHub |
| ZIP на GitHub | 2 мин | ⭐ | Быстро |

---

## 🎯 Моя рекомендация

### Для тебя лучше всего:

**Способ 2: GitHub Desktop**

**Почему:**
- ✅ Не нужно учить команды Git
- ✅ Визуальный интерфейс
- ✅ Автоматическая синхронизация
- ✅ Работает с Railway/Vercel/Netlify

**Время:** 3 минуты

---

## 🚀 После установки

### Если выбрал Git CLI:

```powershell
cd C:\script\link-manager

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/link-manager.git
git push -u origin main
```

### Если выбрал GitHub Desktop:

1. Открыть GitHub Desktop
2. File → Add Local Repository
3. Выбрать папку проекта
4. Publish repository

### Если выбрал Railway CLI:

```powershell
cd C:\script\link-manager

railway login
railway init
railway up
```

---

## ✅ Готово!

Выбери способ который тебе больше нравится и погнали!

**Рекомендую:** GitHub Desktop - самый простой для новичков.

---

**Создано:** 2026-05-13  
**Лучший способ:** GitHub Desktop  
**Время:** 3 минуты
