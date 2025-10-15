const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');

// ✅ Lấy toàn bộ
router.get('/list', async (req, res) => {
  try {
    const schedules = await Schedule.find();
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: 'Không thể lấy dữ liệu' });
  }
});

// ✅ Thêm
router.post('/add', async (req, res) => {
  try {
    const newSchedule = await Schedule.create(req.body);
    res.json({ message: 'Đã thêm', data: newSchedule });
  } catch (err) {
    res.status(500).json({ message: 'Không thể thêm' });
  }
});

// ✅ Cập nhật
router.put('/update/:id', async (req, res) => {
  try {
    const updated = await Schedule.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Đã cập nhật', data: updated });
  } catch (err) {
    res.status(500).json({ message: 'Không thể cập nhật' });
  }
});

// ✅ Xóa
router.delete('/delete/:id', async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa' });
  } catch (err) {
    res.status(500).json({ message: 'Không thể xóa' });
  }
});

module.exports = router;
