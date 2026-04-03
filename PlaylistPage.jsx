import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPlaylistById, getPlaylistSongs, formatDuration } from '../data';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import './CollectionPage.css';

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

export default function PlaylistPage() {
  const { id } = useParams();
  const playlist = getPlaylistById(id);
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();

  if (!playlist) return <div className="collection-page"><p>Playlist not found.</p></div>;

  const songs = getPlaylistSongs(playlist);
  const totalDuration = songs.reduce((acc, s) => acc + s.duration, 0);
  const isThisPlaying = isPlaying && songs.some(s => s.id === currentSong?.id);

  const handlePlayAll = () => {
    if (isThisPlaying) {
      togglePlay();
    } else if (currentSong && songs.some(s => s.id === currentSong.id)) {
      togglePlay();
    } else {
      playSong(songs[0], songs);
    }
  };

  return (
    <div className="collection-page">
      <div className="collection-page__hero" style={{ background: `linear-gradient(180deg, ${playlist.color}99 0%, ${playlist.color}22 60%, transparent 100%)` }}>
        <img src={playlist.cover} alt={playlist.name} className="collection-page__cover" />
        <div className="collection-page__meta">
          <span className="collection-page__type">Playlist</span>
          <h1 className="collection-page__name">{playlist.name}</h1>
          <p className="collection-page__desc">{playlist.description}</p>
          <div className="collection-page__info">
            <span className="collection-page__owner">{playlist.owner}</span>
            <span className="collection-page__dot">·</span>
            <span>{songs.length} songs,</span>
            <span style={{ color: 'var(--text-secondary)' }}>{' '}{formatDuration(totalDuration)}</span>
          </div>
        </div>
      </div>

      <div className="collection-page__actions">
        <button className="collection-play-btn" onClick={handlePlayAll} aria-label="Play">
          {isThisPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      <div className="collection-page__songs">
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
        {songs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} queue={songs} />
        ))}
      </div>
    </div>
  );
}
