# BOX Club

Учебный сайт бокс-клуба на Express, EJS и MongoDB. В проекте есть каталог тренировок, регистрация, вход, выход, счётчик посещений и защищённые страницы программ.

[Открыть готовый сайт BOX Club](https://box-hn4x.onrender.com/)

## Запуск через Docker

1. Скопируй `.env.example` в `.env` и задай случайный `SESSION_SECRET`.
2. Выполни `docker compose up -d --build`.
3. Для первичного заполнения каталога выполни `docker compose exec app npm run seed`. Команда добавляет недостающие программы.
4. Открой [BOX Club](http://localhost:3000).

## Запуск с Node.js и MongoDB

Запусти MongoDB, скопируй `.env.example` в `.env`, задай `SESSION_SECRET` и проверь `MONGODB_URI`. Затем выполни `npm install`, `npm run seed` и `npm start`.

## Публикация на Render

Создай Web Service из ветки `main` с Docker. В настройках сервиса задай `MONGODB_URI` для облачной MongoDB и сгенерируй `SESSION_SECRET`. Установи `SEED_ON_START=1`, чтобы первый запуск заполнил каталог. Переменную `PORT` задаёт Render.

## Ветки

Учебные ветки идут по номерам пунктов пособия. Например, `box6.1` подключает MongoDB, `box6.2` подготавливает данные, а `box6.3` записывает каталог в базу. Ветки `box8_2` и `box8_3` соответствуют пунктам 8.2 и 8.3.

После учебных этапов идут `design` (оформление), `docker` (запуск приложения и базы) и `readme` (документация).
