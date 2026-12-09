const express = require('express');
const router = express.Router();

router.get('/logreg', function (req, res) {
  res.render('logreg', { title: 'Вход или регистрация', error: null });
});

router.post('/logreg', function (req, res) {
  res.render('logreg', { title: 'Вход или регистрация', error: 'Форма подключена; проверка пользователя появится на следующем этапе.' });
});

module.exports = router;
