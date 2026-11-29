const { Training } = require('../models/training');

module.exports = async function (req, res, next) {
  try {
    res.locals.navItems = await Training.find().sort({ order: 1 }).select('slug title');
    next();
  } catch (error) {
    next(error);
  }
};
