require('dotenv').config();
const { connect } = require('../config/mongo');
const { Training } = require('../models/training');
const trainings = require('../data/trainings');

connect().then(async function () {
  await Training.deleteMany({});
  await Training.insertMany(trainings.map(function (training, index) {
    return Object.assign({ order: index + 1 }, training);
  }));
  console.log('Добавлены программы тренировок:', trainings.length);
  await require('mongoose').disconnect();
}).catch(async function (error) {
  console.error(error);
  await require('mongoose').disconnect();
  process.exitCode = 1;
});
