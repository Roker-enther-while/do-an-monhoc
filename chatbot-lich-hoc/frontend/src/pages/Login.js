import React, { useState } from 'react';
import '../styles/PageLayout.css';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? 'register' : 'login';
    const res = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();

    if (data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = '/';
    } else {
      alert(data.message || 'Đăng nhập thất bại!');
    }
  };

  return (
    <div className="content centered">
      <div className="auth-card">
        <h2>{isRegister ? 'Tạo tài khoản' : 'Đăng nhập'}</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Họ và tên"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">{isRegister ? 'Đăng ký' : 'Đăng nhập'}</button>
        </form>

        <p>
          {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}{' '}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Đăng nhập ngay' : 'Đăng ký tại đây'}
          </span>
        </p>

        <div className="google-login">
          <p>Hoặc</p>
          <a href="http://localhost:5000/api/auth/google">
            <button className="google-btn">
              <img src="https://developers.google.com/identity/images/g-logo.png" alt="G" />
              Đăng nhập bằng Google
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
