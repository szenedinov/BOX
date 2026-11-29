const express = require('express');
const router = express.Router();
const { Training } = require('../models/training');

router.get('/', async function (req, res, next) {
  try {
    const trainings = await Training.find().sort({ order: 1 });
    res.render('index', { title: 'BOX Club — бокс для каждого', trainings: trainings });
  } catch (error) {
    next(error);
  }
});

router.post('/feedback', function (req, res) {
  const message = String(req.body.message || '').trim();
  res.render('index', {
    title: 'BOX Club — бокс для каждого',
    trainings: [],
    notice: message ? 'Спасибо! Мы скоро свяжемся.' : 'Напиши, чем помочь.'
  });
});

module.exports = router;
