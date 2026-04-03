import React from 'react';
import { songs } from '../data';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import './LikedSongs.css';

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
  </svg>
);
const PauseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor">
    <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/>
  </svg>
);

export default function LikedSongs() {
  const { likedSongs, playSong, currentSong, isPlaying, togglePlay } = usePlayer();
  const liked = songs.filter(s => likedSongs.has(s.id));
  const isThisPlaying = isPlaying && liked.some(s => s.id === currentSong?.id);

  const handlePlayAll = () => {
    if (!liked.length) return;
    if (isThisPlaying) togglePlay();
    else if (currentSong && liked.some(s => s.id === currentSong.id)) togglePlay();
    else playSong(liked[0], liked);
  };

  return (
    <div className="liked-songs-page">
      <div className="liked-songs__hero">
        <div className="liked-songs__cover">
          <svg width="64" height="64" viewBox="0 0 16 16" fill="white">
            <path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.875L8 14.73l6.782-6.914a4.267 4.267 0 0 0 .942-3.594z"/>
          </svg>
        </div>
        <div className="liked-songs__meta">
          <span className="liked-songs__type">Playlist</span>
          <h1 className="liked-songs__title">Liked Songs</h1>
          <p className="liked-songs__count">{liked.length} songs</p>
        </div>
      </div>

      <div className="liked-songs__actions">
        <button className="collection-play-btn" onClick={handlePlayAll} disabled={!liked.length}>
          {isThisPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      {liked.length === 0 ? (
        <div className="liked-songs__empty">
          <p>Songs you like will appear here.</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
            Save songs by tapping the heart icon.
          </p>
        </div>
      ) : (
        <div className="liked-songs__list">
          <div className="songs-header">
            <span>#</span>
            <span>Title</span>
            <span>Album</span>
            <span style={{ textAlign: 'right' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-3.25a.75.75 0 0 1 .75.75v3l1.5 1.5a.75.75 0 1 1-1.06 1.06l-1.72-1.72V5.5A.75.75 0 0 1 8 4.75z"/>
              </svg>
            </span>
          </div>
          <div className="songs-divider" />
          {liked.map((song, i) => (
            <SongRow key={song.id} song={song} index={i} queue={liked} />
          ))}
        </div>
      )}
    </div>
  );
}
