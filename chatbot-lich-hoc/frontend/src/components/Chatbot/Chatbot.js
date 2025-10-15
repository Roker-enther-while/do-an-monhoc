import React, { useState } from 'react';
import './Chatbot.css';
import { getOptimalSchedule, getUserInfo, updateUserInfo } from '../../services/apiService';

const Chatbot = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: 'Xin chào! Tôi là trợ lý TDMU — bạn cần giúp gì?', sender: 'bot' }
  ]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    const lower = input.toLowerCase();

    // 📌 Nếu hỏi thông tin cá nhân
    if (lower.includes('thông tin') && lower.includes('cá nhân')) {
      const user = await getUserInfo();
      setMessages(prev => [
        ...prev,
        { text: `Họ tên: ${user.name}\nMSSV: ${user.studentId}\nNgành: ${user.major}\nEmail: ${user.email}`, sender: 'bot' }
      ]);
      return;
    }

    // 📌 Nếu yêu cầu cập nhật email
    if (lower.includes('email') && lower.includes('thành')) {
      const match = input.match(/email.*thành\s+(\S+)/i);
      if (match) {
        const newEmail = match[1];
        const updated = await updateUserInfo({ email: newEmail });
        setMessages(prev => [
          ...prev,
          { text: `✅ Đã cập nhật email thành: ${updated.user.email}`, sender: 'bot' }
        ]);
        return;
      }
    }

    // 📌 Nếu yêu cầu xếp lịch học
    if (lower.includes('thời khóa biểu') || lower.includes('xếp lịch')) {
      try {
        const result = await getOptimalSchedule(input);
        setMessages(prev => [
          ...prev,
          { text: 'Đây là thời khóa biểu tối ưu cho bạn 🧭', sender: 'bot' }
        ]);
        console.log(result);
        return;
      } catch {
        setMessages(prev => [...prev, { text: 'Lỗi khi tạo thời khóa biểu.', sender: 'bot' }]);
      }
      return;
    }

    // 📌 Mặc định
    setMessages(prev => [...prev, { text: 'Xin lỗi, tôi chưa hiểu yêu cầu này.', sender: 'bot' }]);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header"><h3>Trợ lý ảo TDMU</h3></div>
      <div className="chatbot-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.sender}`}>{m.text}</div>
        ))}
      </div>
      <div className="chatbot-input-area">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nhập yêu cầu của bạn..."
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>Gửi</button>
      </div>
    </div>
  );
};

export default Chatbot;
