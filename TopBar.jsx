import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TopBar.css';

export default function TopBar() {
  const navigate = useNavigate();

  return (
    <div className="topbar">
      <div className="topbar-nav">
        <button className="nav-btn" onClick={() => navigate(-1)} aria-label="Back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/>
          </svg>
        </button>
        <button className="nav-btn" onClick={() => navigate(1)} aria-label="Forward">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/>
          </svg>
        </button>
      </div>
      <div className="topbar-user">
        <button className="upgrade-btn">Upgrade</button>
        <div className="user-avatar">RK</div>
      </div>
    </div>
  );
}
