const express = require('express');
const router = express.Router();
const { Training } = require('../models/training');

router.get('/', async function (req, res, next) {
  try {
    const trainings = await Training.find().sort({ order: 1 });
    if (!req.headers.cookie?.split(';').some((cookie) => cookie.trim().startsWith('boxclub.welcome='))) {
      res.cookie('boxclub.welcome', '1', { httpOnly: true, sameSite: 'lax' });
    }
    const notice = req.session.notice;
    delete req.session.notice;
    res.render('index', { title: 'BOX Club — бокс для каждого', trainings: trainings, notice: notice });
  } catch (error) {
    next(error);
  }
});

router.post('/feedback', function (req, res) {
  const message = String(req.body.message || '').trim();
  req.session.notice = message ? 'Спасибо! Мы скоро свяжемся.' : 'Напиши, чем помочь.';
  res.redirect('/#join');
});

module.exports = router;
