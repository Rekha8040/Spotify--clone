import React, { useEffect, useRef } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { formatDuration } from '../data';
import './Player.css';

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
  </svg>
);
const PauseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/>
  </svg>
);
const PrevIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-1.4 0V1.7a.7.7 0 0 1 .7-.7z"/>
  </svg>
);
const NextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 1.4 0V1.7a.7.7 0 0 0-.7-.7z"/>
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? 'var(--spotify-green)' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.5">
    <path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.875L8 14.73l6.782-6.914a4.267 4.267 0 0 0 .942-3.594z"/>
  </svg>
);
const VolumeIcon = ({ level }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    {level === 0 ? (
      <path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06zM10.116 1.5A.75.75 0 0 0 8.991.85L4.995 3.5H2.25A1.25 1.25 0 0 0 1 4.75v6.5a1.25 1.25 0 0 0 1.25 1.25h2.745l3.996 2.65a.75.75 0 0 0 1.125-.649V1.5z"/>
    ) : level < 0.5 ? (
      <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a.75.75 0 0 1-.375-.65v-5a.75.75 0 0 1 .375-.65l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3v3.8l5.675 3.275V2.875L2.817 6.15zm10.183.221a.75.75 0 0 1 1.06.044 5.5 5.5 0 0 1 0 7.07.75.75 0 1 1-1.104-1.015 4 4 0 0 0 0-5.04.75.75 0 0 1 .044-1.059z"/>
    ) : (
      <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a.75.75 0 0 1-.375-.65v-5a.75.75 0 0 1 .375-.65l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3v3.8l5.675 3.275V2.875L2.817 6.15zm13.36-1.peoples a.75.75 0 0 0-1.06.044 8 8 0 0 1 0 10.512.75.75 0 1 0 1.104 1.015 9.5 9.5 0 0 0 0-12.542.75.75 0 0 0-.044-.029zm-2.823 1.985a.75.75 0 0 0-1.06.044 5.5 5.5 0 0 0 0 7.07.75.75 0 1 0 1.104-1.015 4 4 0 0 1 0-5.04.75.75 0 0 0-.044-1.059z"/>
    )}
  </svg>
);

export default function Player() {
  const {
    currentSong, isPlaying, volume, setVolume,
    progress, setProgress, duration, setDuration,
    togglePlay, playNext, playPrev,
    likedSongs, toggleLike, isShuffle, repeatMode,
    toggleShuffle, toggleRepeat, audioRef
  } = usePlayer();

  const progressRef = useRef(null);
  const animationRef = useRef(null);

  // Simulate progress since we don't have real audio files
  useEffect(() => {
    if (isPlaying && currentSong) {
      const songDuration = currentSong.duration;
      setDuration(songDuration);
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= songDuration) {
            clearInterval(interval);
            playNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (currentSong) {
      setProgress(0);
      setDuration(currentSong.duration);
    }
  }, [currentSong]);

  const handleProgressClick = (e) => {
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    setProgress(Math.floor(pct * duration));
  };

  const progressPct = duration ? (progress / duration) * 100 : 0;

  if (!currentSong) {
    return (
      <div className="player player-empty">
        <div className="player-left">
          <div className="player-empty-cover" />
          <div className="player-empty-text">
            <span className="player-empty-title">No song playing</span>
            <span className="player-empty-artist">Pick something to listen to</span>
          </div>
        </div>
        <div className="player-center">
          <div className="player-controls">
            <button className="ctrl-btn" disabled><PrevIcon /></button>
            <button className="ctrl-btn play-btn" disabled><PlayIcon /></button>
            <button className="ctrl-btn" disabled><NextIcon /></button>
          </div>
          <div className="progress-bar-container">
            <span className="time-label">0:00</span>
            <div className="progress-track"><div className="progress-fill" style={{ width: 0 }} /></div>
            <span className="time-label">0:00</span>
          </div>
        </div>
        <div className="player-right">
          <div className="volume-control">
            <VolumeIcon level={volume} />
            <input type="range" min="0" max="1" step="0.01" value={volume} className="volume-slider" onChange={e => setVolume(+e.target.value)} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="player">
      <div className="player-left">
        <img src={currentSong.cover} alt={currentSong.title} className="player-cover" />
        <div className="player-info">
          <span className="player-title truncate">{currentSong.title}</span>
          <span className="player-artist truncate">{currentSong.artist}</span>
        </div>
        <button
          className={`ctrl-btn like-btn ${likedSongs.has(currentSong.id) ? 'liked' : ''}`}
          onClick={() => toggleLike(currentSong.id)}
          aria-label="Like"
        >
          <HeartIcon filled={likedSongs.has(currentSong.id)} />
        </button>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            className={`ctrl-btn secondary-btn ${isShuffle ? 'active' : ''}`}
            onClick={toggleShuffle}
            aria-label="Shuffle"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.873 1.34l-6.173 7.356A2.25 2.25 0 0 1 .39 12.5H0V14h.391a3.75 3.75 0 0 0 2.873-1.34l6.173-7.356a2.25 2.25 0 0 1 1.724-.804h1.947l-1.017 1.018a.75.75 0 0 0 1.06 1.06L15.98 3.75 13.15.922zM.391 3.5H0V2h.391c1.109 0 2.16.49 2.873 1.34L4.89 5.277l-.979 1.167-1.796-2.14A2.25 2.25 0 0 0 .39 3.5z"/>
              <path d="m7.5 10.723.98-1.167.957 1.14a2.25 2.25 0 0 0 1.724.804h1.947l-1.017-1.018a.75.75 0 1 1 1.06-1.06l2.829 2.828-2.829 2.828a.75.75 0 1 1-1.06-1.06L13.109 13H11.16a3.75 3.75 0 0 1-2.873-1.34l-.787-.937z"/>
            </svg>
          </button>
          <button className="ctrl-btn" onClick={playPrev} aria-label="Previous"><PrevIcon /></button>
          <button className="ctrl-btn play-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button className="ctrl-btn" onClick={playNext} aria-label="Next"><NextIcon /></button>
          <button
            className={`ctrl-btn secondary-btn ${repeatMode !== 'none' ? 'active' : ''}`}
            onClick={toggleRepeat}
            aria-label="Repeat"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              {repeatMode === 'one' ? (
                <path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h8.5A3.75 3.75 0 0 1 16 4.75v5a3.75 3.75 0 0 1-3.75 3.75H9.81l1.018 1.018a.75.75 0 1 1-1.06 1.06L6.939 12.75l2.829-2.828a.75.75 0 1 1 1.06 1.06L9.811 12h2.439a2.25 2.25 0 0 0 2.25-2.25v-5a2.25 2.25 0 0 0-2.25-2.25h-8.5A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75v-5zM7 5a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2H9v4.5a.5.5 0 0 1-1 0V6H8a1 1 0 0 1-1-1z"/>
              ) : (
                <path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h8.5A3.75 3.75 0 0 1 16 4.75v5a3.75 3.75 0 0 1-3.75 3.75H9.81l1.018 1.018a.75.75 0 1 1-1.06 1.06L6.939 12.75l2.829-2.828a.75.75 0 1 1 1.06 1.06L9.811 12h2.439a2.25 2.25 0 0 0 2.25-2.25v-5a2.25 2.25 0 0 0-2.25-2.25h-8.5A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75v-5z"/>
              )}
            </svg>
          </button>
        </div>
        <div className="progress-bar-container">
          <span className="time-label">{formatDuration(progress)}</span>
          <div className="progress-track" ref={progressRef} onClick={handleProgressClick}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="time-label">{formatDuration(duration)}</span>
        </div>
      </div>

      <div className="player-right">
        <div className="volume-control">
          <VolumeIcon level={volume} />
          <input
            type="range" min="0" max="1" step="0.01" value={volume}
            className="volume-slider"
            onChange={e => setVolume(+e.target.value)}
            style={{ '--pct': `${volume * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
