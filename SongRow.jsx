import React, { useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { formatDuration } from '../data';
import './SongRow.css';

const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
  </svg>
);
const PauseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/>
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? 'var(--spotify-green)' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.5">
    <path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.875L8 14.73l6.782-6.914a4.267 4.267 0 0 0 .942-3.594z"/>
  </svg>
);

export default function SongRow({ song, index, queue, showIndex = true, showAlbum = true }) {
  const { currentSong, isPlaying, playSong, togglePlay, likedSongs, toggleLike } = usePlayer();
  const [hovered, setHovered] = useState(false);
  const isActive = currentSong?.id === song.id;

  const handlePlay = () => {
    if (isActive) {
      togglePlay();
    } else {
      playSong(song, queue || [song]);
    }
  };

  return (
    <div
      className={`song-row ${isActive ? 'song-row--active' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onDoubleClick={handlePlay}
    >
      {showIndex && (
        <div className="song-row__index">
          {hovered || isActive ? (
            <button className="song-row__play-btn" onClick={handlePlay}>
              {isActive && isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
          ) : (
            <span className={isActive ? 'song-row__num--active' : ''}>{index + 1}</span>
          )}
        </div>
      )}

      <div className="song-row__info">
        <img src={song.cover} alt={song.title} className="song-row__cover" />
        <div className="song-row__text">
          <span className={`song-row__title ${isActive ? 'song-row__title--active' : ''}`}>{song.title}</span>
          <span className="song-row__artist">{song.artist}</span>
        </div>
      </div>

      {showAlbum && <div className="song-row__album">{song.album}</div>}

      <div className="song-row__actions">
        <button
          className={`song-row__like ${likedSongs.has(song.id) ? 'song-row__like--liked' : ''} ${hovered || likedSongs.has(song.id) ? 'visible' : ''}`}
          onClick={() => toggleLike(song.id)}
          aria-label="Like"
        >
          <HeartIcon filled={likedSongs.has(song.id)} />
        </button>
        <span className="song-row__duration">{formatDuration(song.duration)}</span>
      </div>
    </div>
  );
}
