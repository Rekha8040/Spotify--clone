import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { playlists, albums } from '../data';
import './Library.css';

const FILTERS = ['All', 'Playlists', 'Albums'];

export default function Library() {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const items = [
    ...(filter !== 'Albums' ? playlists.map(p => ({ ...p, _type: 'playlist' })) : []),
    ...(filter !== 'Playlists' ? albums.map(a => ({ ...a, _type: 'album' })) : []),
  ];

  return (
    <div className="library-page">
      <div className="library-page__header">
        <div className="library-page__title-row">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1.5.866l8-4.598a1 1 0 0 0 0-1.732l-8-10.402zM7 3a1 1 0 0 0-1-1 1 1 0 0 0-1 1v18a1 1 0 0 0 2 0V3z"/>
          </svg>
          <h1 className="library-page__title">Your Library</h1>
        </div>
        <div className="library-page__filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-chip ${filter === f ? 'filter-chip--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="library-page__list">
        {items.map(item => (
          <div
            key={item.id}
            className="library-item"
            onClick={() => navigate(`/${item._type}/${item.id}`)}
          >
            <img src={item.cover} alt={item.name} className={`library-item__img ${item._type === 'album' ? 'library-item__img--album' : ''}`} />
            <div className="library-item__info">
              <span className="library-item__name">{item.name}</span>
              <span className="library-item__meta">
                {item._type === 'playlist' ? `Playlist · ${item.owner}` : `Album · ${item.artist}`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
