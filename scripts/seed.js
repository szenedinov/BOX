const trainings = require('../data/trainings');

console.table(trainings.map(({ slug, title, level }) => ({ slug, title, level })));
