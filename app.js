const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index');
const trainingsRouter = require('./routes/trainings');
const app = express();
const engine = require('ejs-mate');

app.set('views', path.join(__dirname, 'views'));
app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(function (req, res, next) {
  res.locals.navItems = require('./data/trainings');
  next();
});
app.use('/', indexRouter);
app.use('/trainings', trainingsRouter);

app.use(function (req, res) {
  res.status(404).render('error', { title: 'Страница не найдена' });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('BOX Club запущен на порту ' + port);
});
