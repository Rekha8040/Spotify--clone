import React from 'react';
import Sidebar from './Sidebar';
import Player from './Player';
import TopBar from './TopBar';
import '../App.css';

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <div className="page-content">
          <TopBar />
          {children}
        </div>
      </div>
      <div className="player-bar">
        <Player />
      </div>
    </div>
  );
}
