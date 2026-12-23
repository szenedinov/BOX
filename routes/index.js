const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { Training } = require('../models/training');
const { User } = require('../models/user');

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

router.get('/logreg', function (req, res) {
  const error = req.session.authError || null;
  delete req.session.authError;
  res.render('logreg', { title: 'Вход или регистрация', error: error });
});

router.post('/logreg', async function (req, res, next) {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (username.length < 3 || username.length > 32 || password.length < 8) {
    return res.status(400).render('logreg', { title: 'Вход или регистрация', error: 'Имя — от 3 до 32 символов, пароль — не короче 8.' });
  }
  try {
    let user = await User.findOne({ username: username });
    if (!user) {
      user = new User({ username: username, passwordHash: await bcrypt.hash(password, 12) });
      await user.save();
    } else if (!await bcrypt.compare(password, user.passwordHash)) {
      req.session.authError = 'Неверное имя пользователя или пароль.';
      return res.redirect('/logreg');
    }
    await new Promise(function (resolve, reject) {
      req.session.regenerate(function (error) { error ? reject(error) : resolve(); });
    });
    req.session.userId = user._id.toString();
    await new Promise(function (resolve, reject) {
      req.session.save(function (error) { error ? reject(error) : resolve(); });
    });
    res.redirect('/');
  } catch (error) {
    if (error.code === 11000) {
      req.session.authError = 'Не удалось создать аккаунт с таким именем.';
      return res.redirect('/logreg');
    }
    next(error);
  }
});

router.post('/logout', function (req, res, next) {
  req.session.destroy(function (error) {
    if (error) return next(error);
    res.clearCookie('boxclub.sid');
    res.redirect('/');
  });
});

module.exports = router;
