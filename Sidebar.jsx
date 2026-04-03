import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { playlists } from '../data';
import './Sidebar.css';

const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.533 1.279c-5.18 0-9.407 4.573-9.407 10.214 0 5.64 4.226 10.213 9.407 10.213 2.234 0 4.29-.77 5.936-2.058l4.943 5.016a1 1 0 1 0 1.422-1.402l-4.902-4.975a10.024 10.024 0 0 0 2.005-6.794c0-5.64-4.227-10.214-9.404-10.214zm-7.407 10.214c0-4.476 3.316-8.214 7.407-8.214s7.404 3.738 7.404 8.214-3.313 8.213-7.404 8.213-7.407-3.737-7.407-8.213z"/>
  </svg>
);

const LibraryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1.5.866l8-4.598a1 1 0 0 0 0-1.732l-8-10.402zM7 3a1 1 0 0 0-1-1 1 1 0 0 0-1 1v18a1 1 0 0 0 2 0V3z"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/>
    <path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="white">
    <path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.875L8 14.73l6.782-6.914a4.267 4.267 0 0 0 .942-3.594z"/>
  </svg>
);

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <svg viewBox="0 0 1134 340" xmlns="http://www.w3.org/2000/svg" height="40" fill="white">
          <path d="M8 171c0 92 76 168 168 168s168-76 168-168S268 4 176 4 8 79 8 171zm230 78c-39-24-89-30-147-17-14 2-16-18-4-20 63-13 118-7 162 19 11 7 0 24-11 18zm17-45c-45-28-114-36-167-20-17 5-23-21-7-25 61-18 136-9 188 23 14 9 0 31-14 22zM80 133c-17 6-28-23-9-30 59-18 159-15 221 22 17 9 1 37-17 27-54-32-144-35-195-19zm379 91c-17 0-33-6-47-20-1 0-1 1-1 1l-16 19c-1 1-1 2 0 3 18 16 40 24 64 24 34 0 55-19 55-47 0-24-15-37-50-46-29-7-34-12-34-22s10-16 23-16 25 5 35 15c0 0 1 1 2 1s1-1 1-1l14-20c1-1 1-1 0-2-11-10-28-17-52-17-30 0-52 18-52 44 0 2 0 4 .1 6 1 23 17 35 52 44 26 6 32 12 32 22 0 11-10 17-26 17zm95-77v-13c0-1-1-2-2-2h-26c-1 0-2 1-2 2v147c0 1 1 2 2 2h26c1 0 2-1 2-2v-46c10 11 21 16 36 16 27 0 54-21 54-61s-27-60-54-60c-15 0-26 5-36 17zm30 78c-18 0-31-15-31-35s13-34 31-34 30 14 30 34-12 35-30 35zm68 5c0 17 11 28 28 28 14 0 24-4 35-17v13c0 1 1 2 2 2h25c1 0 2-1 2-2v-82c0-1-1-2-2-2h-25c-1 0-2 1-2 2v13c-11-13-21-17-35-17-17 0-28 11-28 28v34zm30-3c-8 0-14-5-14-13v-24c0-8 6-13 14-13 7 0 13 3 19 10v30c-6 7-12 10-19 10zm121-64c-18 0-36 8-47 21l15 17c9-8 19-13 30-13 14 0 22 7 24 19h-64c0 1-.1 3-.1 5 0 32 19 52 49 52 29 0 49-21 49-51 0-31-20-50-55-50zm-2 24c14 0 23 8 25 21h-49c2-13 10-21 24-21zm-169-24c-18 0-36 8-47 21l15 17c9-8 19-13 30-13 14 0 22 7 24 19h-64c0 1-.1 3-.1 5 0 32 19 52 49 52 29 0 49-21 49-51 0-31-20-50-55-50zm-2 24c14 0 23 8 25 21h-49c2-13 10-21 24-21z"/>
        </svg>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
          <HomeIcon /> <span>Home</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <SearchIcon /> <span>Search</span>
        </NavLink>
        <NavLink to="/library" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LibraryIcon /> <span>Your Library</span>
        </NavLink>
      </nav>

      <div className="sidebar-library">
        <div className="library-actions">
          <button className="library-btn"><PlusIcon /> <span>Create Playlist</span></button>
          <NavLink to="/liked" className="library-btn liked-btn">
            <div className="liked-icon"><HeartIcon /></div>
            <span>Liked Songs</span>
          </NavLink>
        </div>
        <div className="library-divider" />
        <div className="playlist-list">
          {playlists.map(pl => (
            <NavLink
              key={pl.id}
              to={`/playlist/${pl.id}`}
              className={({ isActive }) => `playlist-item ${isActive ? 'active' : ''}`}
            >
              {pl.name}
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
