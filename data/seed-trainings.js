const { Training } = require('../models/training');
const trainings = require('./trainings');

async function seedTrainings() {
  await Training.init();
  await Training.bulkWrite(trainings.map((training, index) => ({
    updateOne: {
      filter: { slug: training.slug },
      update: { $setOnInsert: { ...training, order: index + 1 } },
      upsert: true
    }
  })));
}

module.exports = { seedTrainings };
