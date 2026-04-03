import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';
import { getPlaylistSongs, getAlbumSongs } from '../data';
import './Card.css';

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
  </svg>
);

export default function Card({ item, type }) {
  const navigate = useNavigate();
  const { playSong } = usePlayer();

  const handleClick = () => {
    navigate(`/${type}/${item.id}`);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    const songs = type === 'playlist' ? getPlaylistSongs(item) : getAlbumSongs(item);
    if (songs.length > 0) playSong(songs[0], songs);
  };

  const subtitle = type === 'playlist' ? item.description : `${item.year} · ${item.artist}`;

  return (
    <div className="card" onClick={handleClick}>
      <div className="card__image-wrap">
        <img src={item.cover} alt={item.name} className="card__image" loading="lazy" />
        <button className="card__play-btn" onClick={handlePlay} aria-label="Play">
          <PlayIcon />
        </button>
      </div>
      <div className="card__info">
        <span className="card__name">{item.name}</span>
        <span className="card__sub">{subtitle}</span>
      </div>
    </div>
  );
}
