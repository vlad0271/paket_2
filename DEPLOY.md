# Инструкция по деплою — Ивантеевская упаковка (Next.js 14)

## Требования к серверу

| Параметр | Минимум | Рекомендуется |
|----------|---------|---------------|
| ОС | Ubuntu 22.04 LTS | Ubuntu 22.04 LTS |
| CPU | 1 vCPU | 2 vCPU |
| RAM | 1 GB | 2 GB |
| Диск | 10 GB | 20 GB |
| Порты | 80, 443, 22 | 80, 443, 22 |

---

## Шаг 1 — Подготовка сервера

```bash
# Обновить систему
sudo apt update && sudo apt upgrade -y

# Установить Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Проверить версии
node -v   # должно быть v20.x.x
npm -v    # должно быть 10.x.x

# Установить PM2 (менеджер процессов)
sudo npm install -g pm2

# Установить Nginx
sudo apt install -y nginx

# Установить Certbot для SSL (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
```

---

## Шаг 2 — Загрузка проекта на сервер

### Вариант A — через Git (рекомендуется)

```bash
# На сервере: установить git и клонировать репозиторий
sudo apt install -y git
cd /var/www
sudo git clone https://github.com/ВАШ_АККАУНТ/paket_2.git ivanteevsкaya
sudo chown -R $USER:$USER /var/www/ivanteevsкaya
cd /var/www/ivanteevsкaya
```

### Вариант B — через SCP (прямая загрузка файлов)

```bash
# Запустить с локальной машины (Windows — используй WSL или Git Bash)
# Сначала собрать проект локально:
npm run build

# Загрузить файлы на сервер:
scp -r . user@IP_СЕРВЕРА:/var/www/ivanteevsкaya
```

---

## Шаг 3 — Установка зависимостей и сборка

```bash
cd /var/www/ivanteevsкaya

# Установить зависимости (только продакшн)
npm ci --production=false

# Собрать Next.js приложение
npm run build
```

> Сборка занимает 1–2 минуты. В конце должно появиться `✓ Generating static pages`.

---

## Шаг 4 — Запуск через PM2

```bash
# Запустить приложение через PM2
pm2 start npm --name "ivanteevsкaya" -- start

# Проверить статус
pm2 status

# Посмотреть логи
pm2 logs ivanteevsкaya

# Настроить автозапуск при перезагрузке сервера
pm2 startup
# Выполнить команду, которую выведет pm2 startup (она выглядит как sudo env PATH=...)
pm2 save
```

По умолчанию Next.js запускается на порту **3000**.

---

## Шаг 5 — Настройка Nginx (reverse proxy)

```bash
# Создать конфигурацию сайта
sudo nano /etc/nginx/sites-available/ivanteevsкaya
```

Вставить следующее (заменить `ВАШ_ДОМЕН.ru` на реальный домен):

```nginx
server {
    listen 80;
    server_name ВАШ_ДОМЕН.ru www.ВАШ_ДОМЕН.ru;

    # Увеличить лимит для загрузки файлов (изображения)
    client_max_body_size 20M;

    # Логи
    access_log /var/log/nginx/ivanteevsкaya.access.log;
    error_log  /var/log/nginx/ivanteevsкaya.error.log;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Кешировать статику (изображения, шрифты, js, css)
    location /_next/static/ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location /images/ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=86400";
    }
}
```

```bash
# Активировать конфигурацию
sudo ln -s /etc/nginx/sites-available/ivanteevsкaya /etc/nginx/sites-enabled/

# Проверить конфигурацию Nginx
sudo nginx -t

# Перезапустить Nginx
sudo systemctl restart nginx
```

---

## Шаг 6 — SSL сертификат (HTTPS)

```bash
# Получить сертификат Let's Encrypt
sudo certbot --nginx -d ВАШ_ДОМЕН.ru -d www.ВАШ_ДОМЕН.ru

# Certbot сам обновит конфигурацию Nginx для HTTPS
# Проверить автообновление сертификата
sudo certbot renew --dry-run
```

После этого сайт будет доступен по `https://ВАШ_ДОМЕН.ru`.

---

## Обновление сайта (после изменений в коде)

```bash
cd /var/www/ivanteevsкaya

# Если через Git:
git pull origin main

# Установить новые зависимости (если появились)
npm ci --production=false

# Пересобрать
npm run build

# Перезапустить приложение
pm2 restart ivanteevsкaya
```

---

## Полезные команды PM2

```bash
pm2 status               # Статус всех процессов
pm2 logs ivanteevsкaya   # Логи в реальном времени
pm2 restart ivanteevsкaya # Перезапустить
pm2 stop ivanteevsкaya    # Остановить
pm2 delete ivanteevsкaya  # Удалить из PM2
pm2 monit                # Мониторинг CPU/RAM
```

---

## Настройка DNS (у регистратора домена)

| Тип | Имя | Значение |
|-----|-----|---------|
| A | @ | IP_ВАШЕГО_СЕРВЕРА |
| A | www | IP_ВАШЕГО_СЕРВЕРА |

DNS обновляется до 24 часов, обычно — за 15–30 минут.

---

## Проверка после деплоя

- [ ] Сайт открывается по домену
- [ ] HTTPS работает (замок в браузере)
- [ ] Все изображения из галереи загружаются
- [ ] Анимации GSAP работают при прокрутке
- [ ] Форма заявки отправляется без ошибок
- [ ] `pm2 status` показывает `online`
