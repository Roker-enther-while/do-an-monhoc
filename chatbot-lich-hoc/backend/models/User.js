const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String, // mã hóa bằng bcrypt
  googleId: String
});

module.exports = mongoose.model('User', userSchema);
