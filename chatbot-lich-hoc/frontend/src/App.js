import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import StudyAdvisor from "./pages/StudyAdvisor";
import SchedulePage from "./pages/SchedulePage";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

import "./styles/index.css";
import "./styles/PageLayout.css";


// ✨ Hiệu ứng chuyển trang
function AnimatedPage({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}


// ✨ Thành phần chính App
function AppContent() {
  const location = useLocation();

  // eslint-disable-next-line no-unused-vars
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState(
    localStorage.getItem("userName") || "Chưa đăng nhập"
  );

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);

        // nếu token có chứa tên
        if (decoded?.name) {
          localStorage.setItem("userName", decoded.name);
          setUserName(decoded.name);
        }
      } catch (err) {
        console.error("Token không hợp lệ:", err);
        localStorage.removeItem("token");
        setUserName("Chưa đăng nhập");
      }
    }
  }, []);


  return (
    <div className="app-shell">
      {/* --- Sidebar --- */}
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">AI</div>
          <h2>TDMU Helper</h2>
        </div>

        <nav className="menu">
          <NavLink to="/" end className="menu-item">
            Trang chủ
          </NavLink>
          <NavLink to="/advisor" className="menu-item">
            Tư vấn lịch học
          </NavLink>
          <NavLink to="/schedule" className="menu-item">
            Thời khóa biểu
          </NavLink>
          <NavLink to="/profile" className="menu-item">
            Thông tin cá nhân
          </NavLink>
          <NavLink to="/login" className="menu-item">
            Đăng nhập
          </NavLink>
        </nav>

        <div className="invite">
          <p>Trợ lý AI luôn sẵn sàng!</p>
        </div>
      </aside>


      {/* --- Khu vực nội dung chính --- */}
      <main className="main-area">
        <header className="header">
          <div className="title">Bảng điều khiển</div>
          <div className="user">
            <span>{userName}</span>
            <div className="avatar">
              {userName && userName !== "Chưa đăng nhập"
                ? userName.charAt(0).toUpperCase()
                : "?"}
            </div>
          </div>
        </header>

        <div className="content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <AnimatedPage>
                    <Home />
                  </AnimatedPage>
                }
              />
              <Route
                path="/advisor"
                element={
                  <AnimatedPage>
                    <StudyAdvisor />
                  </AnimatedPage>
                }
              />
              <Route
                path="/schedule"
                element={
                  <AnimatedPage>
                    <SchedulePage />
                  </AnimatedPage>
                }
              />
              <Route
                path="/profile"
                element={
                  <AnimatedPage>
                    <Profile />
                  </AnimatedPage>
                }
              />
              <Route
                path="/login"
                element={
                  <AnimatedPage>
                    <Login />
                  </AnimatedPage>
                }
              />
            </Routes>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


// ✨ Gói App trong Router
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
