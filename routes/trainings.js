const express = require('express');
const router = express.Router();
const { Training } = require('../models/training');
const checkAuth = require('../middlewares/checkAuth');

router.get('/:slug', checkAuth, async function (req, res, next) {
  try {
    const training = await Training.findOne({ slug: req.params.slug });
    if (!training) return next();
    res.render('training', { title: training.title, training: training });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
