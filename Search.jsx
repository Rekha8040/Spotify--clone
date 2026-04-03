import React, { useState, useMemo } from 'react';
import { songs, playlists, albums, artists, categories } from '../data';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import './Search.css';

export default function Search() {
  const [query, setQuery] = useState('');
  const { playSong } = usePlayer();

  const results = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();
    return {
      songs: songs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)),
      playlists: playlists.filter(p => p.name.toLowerCase().includes(q)),
      albums: albums.filter(a => a.name.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
      artists: artists.filter(a => a.name.toLowerCase().includes(q)),
    };
  }, [query]);

  const hasResults = results && (
    results.songs.length || results.playlists.length ||
    results.albums.length || results.artists.length
  );

  return (
    <div className="search-page">
      <div className="search-page__bar-wrap">
        <div className="search-bar">
          <svg className="search-bar__icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10.533 1.279c-5.18 0-9.407 4.573-9.407 10.214 0 5.64 4.226 10.213 9.407 10.213 2.234 0 4.29-.77 5.936-2.058l4.943 5.016a1 1 0 1 0 1.422-1.402l-4.902-4.975a10.024 10.024 0 0 0 2.005-6.794c0-5.64-4.227-10.214-9.404-10.214zm-7.407 10.214c0-4.476 3.316-8.214 7.407-8.214s7.404 3.738 7.404 8.214-3.313 8.213-7.404 8.213-7.407-3.737-7.407-8.213z"/>
          </svg>
          <input
            type="text"
            className="search-bar__input"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button className="search-bar__clear" onClick={() => setQuery('')} aria-label="Clear">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1.47 1.47a.75.75 0 0 1 1.06 0L8 6.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L9.06 8l5.47 5.47a.75.75 0 1 1-1.06 1.06L8 9.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L6.94 8 1.47 2.53a.75.75 0 0 1 0-1.06z"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {!query && (
        <div className="search-page__body">
          <h2 className="search-page__section-title">Browse all</h2>
          <div className="categories-grid">
            {categories.map(cat => (
              <div key={cat.id} className="category-card" style={{ background: cat.color }}>
                <span className="category-card__name">{cat.name}</span>
                <img src={cat.cover} alt={cat.name} className="category-card__img" />
              </div>
            ))}
          </div>
        </div>
      )}

      {query && !hasResults && (
        <div className="search-page__empty">
          <p>No results found for "<strong>{query}</strong>"</p>
          <p className="search-page__empty-sub">Check the spelling or try different keywords.</p>
        </div>
      )}

      {query && hasResults && (
        <div className="search-page__results">
          {results.songs.length > 0 && (
            <section className="results-section">
              <h3 className="results-section__title">Songs</h3>
              {results.songs.map((song, i) => (
                <SongRow key={song.id} song={song} index={i} queue={results.songs} />
              ))}
            </section>
          )}
          {results.artists.length > 0 && (
            <section className="results-section">
              <h3 className="results-section__title">Artists</h3>
              <div className="results-grid">
                {results.artists.map(ar => (
                  <div key={ar.id} className="result-artist-card">
                    <img src={ar.cover} alt={ar.name} className="result-artist-card__img" />
                    <span className="result-artist-card__name">{ar.name}</span>
                    <span className="result-artist-card__type">Artist</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {results.playlists.length > 0 && (
            <section className="results-section">
              <h3 className="results-section__title">Playlists</h3>
              <div className="results-grid">
                {results.playlists.map(pl => (
                  <div key={pl.id} className="result-card">
                    <img src={pl.cover} alt={pl.name} className="result-card__img" />
                    <span className="result-card__name">{pl.name}</span>
                    <span className="result-card__sub">Playlist</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {results.albums.length > 0 && (
            <section className="results-section">
              <h3 className="results-section__title">Albums</h3>
              <div className="results-grid">
                {results.albums.map(al => (
                  <div key={al.id} className="result-card">
                    <img src={al.cover} alt={al.name} className="result-card__img result-card__img--rounded" />
                    <span className="result-card__name">{al.name}</span>
                    <span className="result-card__sub">{al.artist}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
