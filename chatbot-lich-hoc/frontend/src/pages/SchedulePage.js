import React, { useEffect, useState } from "react";
import { getOptimalSchedule } from "../services/apiService";
import "../styles/PageLayout.css";

export default function SchedulePage() {
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getOptimalSchedule("xem thời khóa biểu");
        setSchedule(data?.timetable || []);
      } catch (err) {
        console.error("Lỗi tải thời khóa biểu:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="content">
      <h2 className="page-title">Thời khóa biểu của bạn</h2>
      <p className="page-desc">
        Đây là lịch học được hệ thống gợi ý hoặc lấy từ cơ sở dữ liệu.
      </p>

      {schedule.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Môn học</th>
              <th>Giảng viên</th>
              <th>Phòng học</th>
              <th>Thời gian</th>
              <th>Thứ</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item, index) => (
              <tr key={index}>
                <td>{item.courseName}</td>
                <td>{item.teacher}</td>
                <td>{item.room}</td>
                <td>{item.time}</td>
                <td>{item.day}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty-note">Chưa có dữ liệu thời khóa biểu.</p>
      )}
    </div>
  );
}
