// backend/routes/scheduleRoutes.js
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { generateOptimalSchedule } = require('../services/gaScheduler');
const { detectIntent, generateResponse } = require('../utils/nlpHelper');
const Schedule = require('../models/Schedule');

router.post('/optimize', async (req, res) => {
    const { userInput } = req.body;
    console.log('Backend nhận yêu cầu:', userInput);

    const intent = detectIntent(userInput);
    const reply = generateResponse(intent);

    let data = {};

    if (intent === 'create_schedule') {
        data = await generateOptimalSchedule();
    } else if (intent === 'get_subjects') {
        data = await Course.find();
    }

    res.json({
        message: reply,
        intent: intent,
        result: data
    });
});
router.post('/add', async (req, res) => {
  try {
    const { courseName, teacher, room, time, day } = req.body;
    const newSchedule = await Schedule.create({ courseName, teacher, room, time, day });
    res.json({ message: 'Thêm môn học thành công', data: newSchedule });
  } catch (err) {
    res.status(500).json({ message: 'Không thể thêm môn học', error: err.message });
  }
});

// ✅ Lấy danh sách toàn bộ thời khóa biểu
router.get('/list', async (req, res) => {
  try {
    const schedules = await Schedule.find();
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: 'Không thể lấy thời khóa biểu', error: err.message });
  }
});
module.exports = router;
