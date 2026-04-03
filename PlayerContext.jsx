import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { songs } from '../data';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // none | one | all
  const [likedSongs, setLikedSongs] = useState(new Set(['1', '3', '6']));
  const audioRef = useRef(null);

  const playSong = useCallback((song, songQueue = null) => {
    setCurrentSong(song);
    setIsPlaying(true);
    if (songQueue) {
      setQueue(songQueue);
      setQueueIndex(songQueue.findIndex(s => s.id === song.id));
    }
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const playNext = useCallback(() => {
    if (!queue.length) return;
    let nextIndex;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (queueIndex + 1) % queue.length;
    }
    setQueueIndex(nextIndex);
    setCurrentSong(queue[nextIndex]);
    setIsPlaying(true);
  }, [queue, queueIndex, isShuffle]);

  const playPrev = useCallback(() => {
    if (!queue.length) return;
    if (progress > 3) {
      setProgress(0);
      return;
    }
    const prevIndex = (queueIndex - 1 + queue.length) % queue.length;
    setQueueIndex(prevIndex);
    setCurrentSong(queue[prevIndex]);
    setIsPlaying(true);
  }, [queue, queueIndex, progress]);

  const toggleLike = useCallback((songId) => {
    setLikedSongs(prev => {
      const next = new Set(prev);
      if (next.has(songId)) next.delete(songId);
      else next.add(songId);
      return next;
    });
  }, []);

  const toggleShuffle = useCallback(() => setIsShuffle(prev => !prev), []);
  const toggleRepeat = useCallback(() => {
    setRepeatMode(prev => prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none');
  }, []);

  return (
    <PlayerContext.Provider value={{
      currentSong, isPlaying, queue, queueIndex,
      volume, setVolume, progress, setProgress,
      duration, setDuration, isShuffle, repeatMode,
      likedSongs, playSong, togglePlay, playNext, playPrev,
      toggleLike, toggleShuffle, toggleRepeat, audioRef
    }}>
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
};
