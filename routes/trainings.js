const express = require('express');
const router = express.Router();
const trainings = require('../data/trainings');

router.get('/:slug', function (req, res, next) {
  const training = trainings.find(function (item) { return item.slug === req.params.slug; });
  if (!training) return next();
  res.render('training', { title: training.title, training: training });
});

module.exports = router;
