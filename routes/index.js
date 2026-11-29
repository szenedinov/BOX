const express = require('express');
const router = express.Router();

router.get('/', function (req, res) {
  res.render('index', { title: 'BOX Club — бокс для каждого' });
});

router.post('/feedback', function (req, res) {
  const message = String(req.body.message || '').trim();
  res.render('index', { title: 'BOX Club — бокс для каждого', notice: message ? 'Спасибо! Мы скоро свяжемся.' : 'Напиши, чем помочь.' });
});

module.exports = router;
