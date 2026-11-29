const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index');
const trainingsRouter = require('./routes/trainings');
const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/trainings', trainingsRouter);

app.use(function (req, res) {
  res.status(404).render('error', { title: 'Страница не найдена' });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('BOX Club запущен на порту ' + port);
});
