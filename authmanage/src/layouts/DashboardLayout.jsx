import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import "./DashboardLayout.css";

export default function DashboardLayout({ sidebarItems }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : "collapsed"}`}>
        <div className="sidebar-header">
          <h2>MyApp</h2>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
        </div>
        <ul className="sidebar-menu">
          {sidebarItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Section */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <h3>Dashboard</h3>
          </div>
          <div className="header-right">
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/";
              }}
            >
              Logout
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="content-area">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="footer">© {new Date().getFullYear()} My Auth App</footer>
      </div>
    </div>
  );
}
