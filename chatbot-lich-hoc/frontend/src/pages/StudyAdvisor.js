import React from 'react';
import Chatbot from '../components/Chatbot/Chatbot';
import '../styles/PageLayout.css';

export default function StudyAdvisor() {
  return (
    <div className="content">
      <h2 className="page-title">Trợ lý ảo TDMU</h2>
      <p className="page-desc">
        Chatbot thông minh hỗ trợ bạn sắp xếp lịch học và trả lời thắc mắc về môn học.
      </p>

      <div className="page">
            <h2 className="page-title">Tư vấn lịch học</h2>
            <Chatbot />
        </div>
    </div>
  );
}
