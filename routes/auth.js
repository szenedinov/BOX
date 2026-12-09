const express = require('express');
const router = express.Router();

router.get('/logreg', function (req, res) {
  res.render('logreg', { title: 'Вход или регистрация', error: null });
});

router.post('/logreg', function (req, res) {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (!username || !password) {
    return res.sendStatus(400);
  }
  res.redirect('/logreg');
});

module.exports = router;
