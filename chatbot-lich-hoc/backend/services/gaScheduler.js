// backend/services/gaScheduler.js
const Course = require('../models/Course');

async function generateOptimalSchedule() {
    try {
        const courses = await Course.find(); // Lấy toàn bộ môn học từ MongoDB

        // Nếu bạn muốn tránh trùng giờ, có thể lọc cơ bản:
        const timetable = [];
        const usedTimes = new Set();

        for (const course of courses) {
            if (!usedTimes.has(`${course.day}-${course.time}`)) {
                usedTimes.add(`${course.day}-${course.time}`);
                timetable.push({
                    subject: course.name,
                    day: course.day,
                    time: course.time,
                    room: course.room,
                    teacher: course.teacher
                });
            }
        }

        return {
            scheduleId: `DB_${Date.now()}`,
            timetable
        };
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu từ MongoDB:", error);
        return { error: "Không thể truy xuất dữ liệu môn học." };
    }
}

module.exports = { generateOptimalSchedule };
