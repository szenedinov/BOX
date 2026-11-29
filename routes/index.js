const express = require('express');
const router = express.Router();
const trainings = require('../data/trainings');

router.get('/', function (req, res) {
  res.render('index', { title: 'BOX Club — бокс для каждого', trainings: trainings });
});

router.post('/feedback', function (req, res) {
  const message = String(req.body.message || '').trim();
  res.render('index', { title: 'BOX Club — бокс для каждого', trainings: trainings, notice: message ? 'Спасибо! Мы скоро свяжемся.' : 'Напиши, чем помочь.' });
});

module.exports = router;
