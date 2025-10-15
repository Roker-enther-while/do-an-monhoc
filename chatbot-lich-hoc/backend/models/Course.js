// backend/models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    day: { type: String, required: true },
    time: { type: String, required: true },
    room: { type: String },
    teacher: { type: String },
    credits: { type: Number, default: 3 }
});

module.exports = mongoose.model('Course', courseSchema);
