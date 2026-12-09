const { User } = require('../models/user');

module.exports = async function (req, res, next) {
  res.locals.user = null;
  if (!req.session.userId) return next();
  try {
    res.locals.user = await User.findById(req.session.userId).select('username');
    if (!res.locals.user) delete req.session.userId;
    next();
  } catch (error) {
    next(error);
  }
};
