const { connect, client } = require('../config/mongo');
const trainings = require('../data/trainings');

connect().then(async function (db) {
  await db.collection('trainings').deleteMany({});
  await db.collection('trainings').insertMany(trainings);
  console.log('Добавлены программы тренировок:', trainings.length);
}).catch(console.error).finally(function () {
  return client.close();
});
