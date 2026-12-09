module.exports = function (req, res, next) {
  if (!req.session.userId) {
    req.session.authError = 'Войди или зарегистрируйся, чтобы открыть план тренировки.';
    return res.redirect('/logreg');
  }
  next();
};
