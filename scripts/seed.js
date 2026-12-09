require('dotenv').config();
const { connect } = require('../config/mongo');
const { seedTrainings } = require('../data/seed-trainings');

connect().then(async function () {
  await seedTrainings();
  console.log('Каталог тренировок готов');
  await require('mongoose').disconnect();
}).catch(async function (error) {
  console.error(error);
  await require('mongoose').disconnect();
  process.exitCode = 1;
});
