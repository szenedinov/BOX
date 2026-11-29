require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const indexRouter = require('./routes/index');
const trainingsRouter = require('./routes/trainings');
const authRouter = require('./routes/auth');
const app = express();
const engine = require('ejs-mate');

app.set('views', path.join(__dirname, 'views'));
app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(session({
  name: 'boxclub.sid',
  secret: process.env.SESSION_SECRET || 'development-only-change-me',
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/boxclub', collectionName: 'sessions' }),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 }
}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(function (req, res, next) {
  if (req.method === 'GET') req.session.visits = (req.session.visits || 0) + 1;
  res.locals.visitCount = req.session.visits || 0;
  next();
});
app.use(require('./middlewares/createMenu'));
app.use(require('./middlewares/createUser'));
app.use('/', authRouter);
app.use('/', indexRouter);
app.use('/trainings', trainingsRouter);

app.use(function (req, res) {
  res.status(404).render('error', { title: 'Страница не найдена', message: 'Такой страницы нет.' });
});

app.use(function (error, req, res, next) {
  console.error(error);
  res.status(error.status || 500).render('error', { title: 'Ошибка сервера', message: 'Не удалось загрузить страницу.' });
});

module.exports = app;
