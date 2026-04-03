import React, { useState, useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { playlists, albums, artists, songs } from '../data';
import Card from '../components/Card';
import ArtistCard from '../components/ArtistCard';
import SectionRow from '../components/SectionRow';
import SongRow from '../components/SongRow';
import './Home.css';

const greetings = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};

const QUICK_PICKS = ['p1','p2','p3','p4','p5','p6'];

export default function Home() {
  const { playSong, likedSongs } = usePlayer();
  const [greeting] = useState(greetings());

  const quickPicks = playlists.filter(p => QUICK_PICKS.includes(p.id));
  const recentSongs = songs.slice(0, 5);

  return (
    <div className="home">
      <div className="home__greeting-section">
        <h1 className="home__greeting">{greeting}</h1>
        <div className="home__quick-grid">
          {quickPicks.map(pl => (
            <QuickPickItem key={pl.id} item={pl} />
          ))}
        </div>
      </div>

      <div className="home__body">
        <SectionRow title="Featured Playlists" seeAll>
          {playlists.map(pl => (
            <Card key={pl.id} item={pl} type="playlist" />
          ))}
        </SectionRow>

        <SectionRow title="Popular Albums" seeAll>
          {albums.map(al => (
            <Card key={al.id} item={al} type="album" />
          ))}
        </SectionRow>

        <SectionRow title="Popular Artists" seeAll>
          {artists.map(ar => (
            <ArtistCard key={ar.id} artist={ar} />
          ))}
        </SectionRow>

        <section className="home__trending">
          <h2 className="section-title">Trending Now</h2>
          <div className="home__songs-header">
            <span>#</span>
            <span>Title</span>
            <span>Album</span>
            <span style={{ textAlign: 'right' }}>Duration</span>
          </div>
          <div className="home__songs-divider" />
          {recentSongs.map((song, i) => (
            <SongRow key={song.id} song={song} index={i} queue={recentSongs} />
          ))}
        </section>
      </div>
    </div>
  );
}

function QuickPickItem({ item }) {
  const { playSong } = usePlayer();
  const [hover, setHover] = useState(false);

  return (
    <div
      className="quick-pick"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={item.cover} alt={item.name} className="quick-pick__img" />
      <span className="quick-pick__name">{item.name}</span>
      {hover && (
        <button
          className="quick-pick__play"
          onClick={(e) => { e.stopPropagation(); }}
          aria-label="Play"
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
          </svg>
        </button>
      )}
    </div>
  );
}
