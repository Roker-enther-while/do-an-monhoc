import React from 'react';

export default function Sidebar() {
  return (
    <>
      <div className="brand">
        <div className="logo">TD</div>
        <div>
          <h2>TDMU Helper</h2>
          <div style={{fontSize:12, color:'rgba(255,255,255,0.8)'}}>Trợ lý hỗ trợ xếp lịch</div>
        </div>
      </div>

      <div className="menu">
        <div className="menu-item active">Trang chủ</div>
        <div className="menu-item">Tư vấn lịch học</div>
        <div className="menu-item">Thời khóa biểu</div>
        <div className="menu-item">Thông tin cá nhân</div>
        <div className="menu-item">Đăng xuất</div>
      </div>

      <div className="invite">
        <div style={{fontWeight:700}}>Mời bạn bè</div>
        <div style={{fontSize:13, color:'#374151'}}>Mời thành viên cùng quản lý thời khóa biểu</div>
        <button style={{marginTop:10}}>+ Mời bạn</button>
      </div>
    </>
  );
}
