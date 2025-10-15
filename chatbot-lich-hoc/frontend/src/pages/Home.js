import React from 'react';
import '../styles/PageLayout.css';

export default function Home() {
  return (
    <div className="content">
      <h2 className="page-title">Tổng quan hệ thống</h2>
      <div className="grid">
        <div className="card highlight">
          <h3>Lịch học hôm nay</h3>
          <p>Bạn không có lớp học nào trong hôm nay 🎉</p>
        </div>
        <div className="card">
          <h3>Tiến độ học tập</h3>
          <div className="progress">
            <div className="progress-bar" style={{width: '75%'}}></div>
          </div>
          <p>Đã hoàn thành 9/12 môn học</p>
        </div>
        <div className="card">
          <h3>Gợi ý từ trợ lý</h3>
          <p>Thử hỏi: <i>“Sắp xếp lịch học hợp lý cho tuần này”</i></p>
        </div>
      </div>
    </div>
  );
}
