import React from 'react';
import ScheduleDisplay from '../ScheduleDisplay/ScheduleDisplay';

export default function Dashboard({ scheduleData }) {
  return (
    <>
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <h3 style={{fontSize:18, fontWeight:700}}>Gợi ý Thời Khóa Biểu</h3>
            <div style={{color:'var(--muted)', fontSize:13}}>Dự đoán lịch học tối ưu dựa trên dữ liệu môn học</div>
          </div>
        </div>
        <ScheduleDisplay scheduleData={scheduleData} />
      </div>

      <div className="card">
        <h3 style={{fontSize:18, fontWeight:700}}>Tiến độ học tập</h3>
        <p style={{color:'var(--muted)', marginTop:8}}>Các mục tiêu học tập và tiến trình sẽ hiển thị tại đây (nâng cấp sau).</p>
      </div>
    </>
  );
}
