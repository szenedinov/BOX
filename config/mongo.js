const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function connect() {
  await client.connect();
  console.log('Подключено к MongoDB');
  return client.db(process.env.MONGODB_DB || 'boxclub');
}

module.exports = { client, connect };
