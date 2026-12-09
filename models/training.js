const mongoose = require('mongoose');
const { Schema } = mongoose;

const trainingSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  level: { type: String, required: true },
  duration: { type: String, required: true },
  coach: { type: String, required: true },
  order: { type: Number, default: 0 }
});

module.exports.Training = mongoose.model('Training', trainingSchema);
