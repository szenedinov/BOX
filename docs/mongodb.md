# Команды MongoDB для BOX Club

После запуска `npm run seed` подключись к `mongosh` и выбери базу:

```javascript
use boxclub
db.trainings.find()
```

Примеры запросов для коллекции тренировок:

```javascript
db.trainings.find({ level: 'Начинающие' })
db.trainings.find({ duration: '55 минут' })
db.trainings.find({ level: { $ne: 'Начинающие' } })
db.trainings.find({ coach: { $exists: true } })
db.trainings.find().sort({ title: 1 })
```

URI базы можно переопределить переменной `MONGODB_URI`; имя базы — `MONGODB_DB`.

Сессии браузера тоже сохраняются в MongoDB, в коллекции `sessions`.
