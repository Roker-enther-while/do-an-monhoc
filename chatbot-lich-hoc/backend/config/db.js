const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = 'mongodb+srv://Project:lyF4adkRlWAh7ic6@cluster0.nezid0i.mongodb.net/ChatbotLichHoc?retryWrites=true&w=majority&appName=Cluster0';

    await mongoose.connect(uri);
    console.log('✅ MongoDB Connected...');
  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
