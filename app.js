const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

app.get('/', function (req, res) {
  res.send('<!doctype html><html lang="ru"><meta charset="utf-8"><title>BOX Club</title><body><h1>BOX Club</h1><p>Бокс — твой темп, твои правила.</p><form method="post"><label>Вопрос о тренировках <input name="message" required></label><button>Отправить</button></form></body></html>');
});

app.post('/', function (req, res) {
  const message = String(req.body.message || '').trim();
  res.send('<!doctype html><html lang="ru"><meta charset="utf-8"><title>BOX Club</title><body><h1>Спасибо за интерес к BOX Club</h1><p>Заявка принята.</p><a href="/">На главную</a></body></html>');
  console.log('Получен вопрос о тренировках длиной', message.length);
});

app.listen(port, function () {
  console.log('BOX Club запущен на порту ' + port);
});
