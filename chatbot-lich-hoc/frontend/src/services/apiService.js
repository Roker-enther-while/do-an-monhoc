const API_BASE_URL = 'http://localhost:5000/api';

// === PHẦN CHATBOT ===
export const getOptimalSchedule = async (userInput) => {
  const response = await fetch(`${API_BASE_URL}/schedule/optimize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userInput })
  });
  if (!response.ok) throw new Error('Lỗi khi lấy lịch học');
  return response.json();
};

// === PHẦN NGƯỜI DÙNG ===
export const getUserInfo = async () => {
  const res = await fetch(`${API_BASE_URL}/user/info`);
  return res.json();
};

export const updateUserInfo = async (data) => {
  const res = await fetch(`${API_BASE_URL}/user/update`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

// === PHẦN THỜI KHÓA BIỂU CRUD ===
export const getAllSchedules = async () => {
  const res = await fetch(`${API_BASE_URL}/schedule/list`);
  return res.json();
};

export const addSchedule = async (data) => {
  const res = await fetch(`${API_BASE_URL}/schedule/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateSchedule = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/schedule/update/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteSchedule = async (id) => {
  const res = await fetch(`${API_BASE_URL}/schedule/delete/${id}`, {
    method: 'DELETE'
  });
  return res.json();
};
