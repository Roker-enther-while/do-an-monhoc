import React from "react";
import "../styles/PageLayout.css";

function Profile() {
  return (
    <div className="content">
      <h2 className="page-title">Thông tin cá nhân</h2>
      <div className="card profile-card">
        <div className="avatar large">?</div>
        <div>
          <p><strong>Họ tên:</strong> Chưa đăng nhập</p>
          <p><strong>Mã sinh viên:</strong> ...</p>
          <p><strong>Ngành học:</strong> ...</p>
          <p><strong>Email:</strong> ...</p>
        </div>
      </div>
    </div>
  );
}
export default Profile;