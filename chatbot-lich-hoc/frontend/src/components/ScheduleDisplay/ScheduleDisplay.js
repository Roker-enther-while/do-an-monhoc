import React, { useEffect } from 'react';

const ScheduleDisplay = ({ scheduleData }) => {
  useEffect(() => {
    console.log('ScheduleDisplay nhận:', scheduleData);
  }, [scheduleData]);

  const timetable = scheduleData?.timetable || [];

  return (
    <div style={{marginTop:12}}>
      {timetable.length === 0 ? (
        <div className="empty-note">Chưa có TKB. Hãy yêu cầu trợ lý ảo để tạo một lịch học mới!</div>
      ) : (
        <div className="schedule-grid">
          {timetable.map((item, idx) => (
            <div className="schedule-item" key={idx}>
              <h4>{item.subject}</h4>
              <p>🗓️ {item.day} • 🕒 {item.time}</p>
              <p>📍 {item.room || 'Chưa có phòng'}</p>
              <p>👨‍🏫 {item.teacher || 'Chưa có giảng viên'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ScheduleDisplay;
