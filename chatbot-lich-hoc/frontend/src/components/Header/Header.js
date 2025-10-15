import React from 'react';

export default function Header() {
  return (
    <div className="header">
      <div>
        <div className="title">Bảng điều khiển</div>
        <div style={{color:'#6b7280'}}>Quản lý thời khóa biểu & trợ lý AI</div>
      </div>

      <div className="user">
        <div style={{textAlign:'right'}}>
          <div style={{fontWeight:600}}>Vũ Đức Tài</div>
          <div style={{fontSize:12, color:'var(--muted)'}}>Sinh viên - D23CNTT04</div>
        </div>
        <div className="avatar">T</div>
      </div>
    </div>
  );
}
