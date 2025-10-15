const express = require('express');
const router = express.Router();
const User = require('../models/User');

// 📌 Lấy thông tin người dùng
router.get('/info', async (req, res) => {
  try {
    const user = await User.findOne();
    if (!user) return res.status(404).json({ message: 'Không tìm thấy thông tin người dùng.' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server', error: err.message });
  }
});

// 📌 Cập nhật thông tin
router.post('/update', async (req, res) => {
  try {
    const update = req.body;
    const user = await User.findOneAndUpdate({}, update, { new: true });
    res.json({ message: 'Cập nhật thành công', user });
  } catch (err) {
    res.status(500).json({ message: 'Không thể cập nhật', error: err.message });
  }
});

module.exports = router;
