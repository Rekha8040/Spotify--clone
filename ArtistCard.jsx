import React from 'react';
import './ArtistCard.css';

export default function ArtistCard({ artist }) {
  return (
    <div className="artist-card">
      <div className="artist-card__img-wrap">
        <img src={artist.cover} alt={artist.name} className="artist-card__img" loading="lazy" />
      </div>
      <div className="artist-card__info">
        <span className="artist-card__name">{artist.name}</span>
        <span className="artist-card__genre">Artist</span>
      </div>
    </div>
  );
}
