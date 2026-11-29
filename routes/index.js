var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
  res.render('index', {
    title: 'BOX Club — бокс для каждого',
    programs: [
      { number: '01', name: 'Бокс с нуля', detail: 'Поставим стойку, научим двигаться и бить. Опыт не нужен.', tag: 'Первый шаг' },
      { number: '02', name: 'Групповые тренировки', detail: 'Техника, работа на мешках и раундах в команде.', tag: 'Все уровни' },
      { number: '03', name: 'Персональный тренер', detail: 'Программа и темп занятий под твои цели.', tag: 'Один на один' }
    ],
    schedule: [
      { day: 'ПН / СР / ПТ', time: '08:00', name: 'Утренняя техника', level: 'Все уровни' },
      { day: 'ПН / СР / ПТ', time: '18:30', name: 'Бокс с нуля', level: 'Начинающие' },
      { day: 'ВТ / ЧТ', time: '19:00', name: 'Работа в парах', level: 'Средний уровень' },
      { day: 'СБ', time: '11:00', name: 'Открытый ринг', level: 'Все уровни' }
    ]
  });
});

module.exports = router;
