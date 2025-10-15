import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Dashboard from '../Dashboard/Dashboard';
import Chatbot from '../Chatbot/Chatbot';

export default function MainLayout({ schedule, onScheduleUpdate }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <div className="main-area">
        <Header />
        <div className="content">
          <div className="dashboard">
            <Dashboard scheduleData={schedule} />
          </div>
          <div className="chat-col">
            <Chatbot onScheduleUpdate={onScheduleUpdate} />
          </div>
        </div>
      </div>
    </div>
  );
}
