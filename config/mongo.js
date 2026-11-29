const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/boxclub';

async function connect() {
  await mongoose.connect(uri);
  console.log('Подключено к MongoDB через Mongoose');
  return mongoose.connection;
}

module.exports = { connect };
