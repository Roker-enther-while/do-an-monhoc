const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  teacher: String,
  room: String,
  time: String,
  day: String
});

module.exports = mongoose.model('Schedule', scheduleSchema);
