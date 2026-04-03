# 🎵 Spotify Clone

A full-featured Spotify clone built with **React 18**, **React Router v6**, and modern CSS. No external UI libraries — everything is handcrafted.

## ✨ Features

- 🏠 **Home** — Personalized greeting, quick picks, featured playlists, albums, artists, trending songs
- 🔍 **Search** — Live search across songs, artists, playlists, albums with category browsing
- 📚 **Library** — Filter between playlists and albums
- 🎵 **Playlist / Album Pages** — Hero banner with dominant color gradient, song list
- ❤️ **Liked Songs** — Save/unsave tracks with heart button
- ▶️ **Player Bar** — Play/pause, skip, progress bar, volume slider, shuffle, repeat modes
- 🔀 **Shuffle & Repeat** — Shuffle queue or loop one/all tracks
- 🎨 **Pixel-perfect Spotify UI** — Dark theme, green accents, hover interactions

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx       # App shell
│   ├── Sidebar.jsx      # Navigation sidebar
│   ├── TopBar.jsx       # Top navigation bar
│   ├── Player.jsx       # Bottom audio player
│   ├── Card.jsx         # Playlist / Album card
│   ├── ArtistCard.jsx   # Artist card (circular)
│   ├── SongRow.jsx      # Song list row
│   └── SectionRow.jsx   # Section with title + grid
├── context/
│   └── PlayerContext.jsx  # Global audio state
├── pages/
│   ├── Home.jsx
│   ├── Search.jsx
│   ├── Library.jsx
│   ├── PlaylistPage.jsx
│   ├── AlbumPage.jsx
│   └── LikedSongs.jsx
├── data.js              # Mock data (songs, playlists, albums, artists)
├── App.jsx              # Routing
└── index.css            # Global styles + CSS variables
```

## 🔧 Pushing to GitHub

```bash
# Inside the project folder
git init
git add .
git commit -m "feat: Initial Spotify Clone"

# Replace with your actual repository URL
git remote add origin https://github.com/Rekha8040/spotify-clone.git
git branch -M main
git push -u origin main
```

## 🛠 Tech Stack

- React 18
- React Router v6
- CSS Variables (no Tailwind / styled-components)
- Mock data (no backend required)

---

Built with ❤️ by Rekha8040
