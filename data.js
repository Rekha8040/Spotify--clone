export const COLORS = [
  '#E13300', '#503750', '#477D95', '#608108',
  '#7358A7', '#D84000', '#1E3264', '#148A08',
  '#E8115B', '#090E08', '#BC5900', '#056952'
];

export const songs = [
  {
    id: '1', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours',
    duration: 200, cover: 'https://picsum.photos/seed/blinding/300/300',
    color: '#E13300', genre: 'Pop',
  },
  {
    id: '2', title: 'Shape of You', artist: 'Ed Sheeran', album: 'Divide',
    duration: 234, cover: 'https://picsum.photos/seed/shape/300/300',
    color: '#477D95', genre: 'Pop',
  },
  {
    id: '3', title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia',
    duration: 203, cover: 'https://picsum.photos/seed/levitating/300/300',
    color: '#7358A7', genre: 'Dance/Pop',
  },
  {
    id: '4', title: 'Stay', artist: 'The Kid LAROI & Justin Bieber', album: 'F*CK LOVE',
    duration: 141, cover: 'https://picsum.photos/seed/stay123/300/300',
    color: '#503750', genre: 'Pop/Hip-Hop',
  },
  {
    id: '5', title: 'Peaches', artist: 'Justin Bieber', album: 'Justice',
    duration: 198, cover: 'https://picsum.photos/seed/peaches/300/300',
    color: '#608108', genre: 'R&B',
  },
  {
    id: '6', title: 'Good 4 U', artist: 'Olivia Rodrigo', album: 'SOUR',
    duration: 178, cover: 'https://picsum.photos/seed/good4u/300/300',
    color: '#E8115B', genre: 'Pop/Rock',
  },
  {
    id: '7', title: 'Montero', artist: 'Lil Nas X', album: 'Montero',
    duration: 137, cover: 'https://picsum.photos/seed/montero/300/300',
    color: '#1E3264', genre: 'Hip-Hop',
  },
  {
    id: '8', title: 'Kiss Me More', artist: 'Doja Cat ft. SZA', album: 'Planet Her',
    duration: 208, cover: 'https://picsum.photos/seed/kissme/300/300',
    color: '#BC5900', genre: 'R&B',
  },
  {
    id: '9', title: 'Heat Waves', artist: 'Glass Animals', album: 'Dreamland',
    duration: 238, cover: 'https://picsum.photos/seed/heatwaves/300/300',
    color: '#148A08', genre: 'Indie/Pop',
  },
  {
    id: '10', title: 'drivers license', artist: 'Olivia Rodrigo', album: 'SOUR',
    duration: 242, cover: 'https://picsum.photos/seed/driverslicense/300/300',
    color: '#056952', genre: 'Pop',
  },
  {
    id: '11', title: 'Happier Than Ever', artist: 'Billie Eilish', album: 'Happier Than Ever',
    duration: 295, cover: 'https://picsum.photos/seed/happier/300/300',
    color: '#503750', genre: 'Pop',
  },
  {
    id: '12', title: 'Butter', artist: 'BTS', album: 'Butter',
    duration: 164, cover: 'https://picsum.photos/seed/butter123/300/300',
    color: '#E13300', genre: 'K-Pop',
  },
];

export const playlists = [
  {
    id: 'p1', name: 'Chill Vibes', description: 'Kick back and relax with these smooth tracks.',
    cover: 'https://picsum.photos/seed/chill/300/300', color: '#477D95',
    songs: ['1', '3', '9', '10', '11'],
    owner: 'Spotify',
  },
  {
    id: 'p2', name: 'Top Hits 2024', description: "The biggest songs right now.",
    cover: 'https://picsum.photos/seed/tophits/300/300', color: '#E8115B',
    songs: ['1', '2', '4', '5', '6', '7'],
    owner: 'Spotify',
  },
  {
    id: 'p3', name: 'Hip-Hop Central', description: 'The best in hip-hop and rap.',
    cover: 'https://picsum.photos/seed/hiphop/300/300', color: '#1E3264',
    songs: ['4', '7', '8', '12'],
    owner: 'Spotify',
  },
  {
    id: 'p4', name: 'Pop Favorites', description: 'Upbeat pop jams to brighten your day.',
    cover: 'https://picsum.photos/seed/popfav/300/300', color: '#7358A7',
    songs: ['2', '3', '5', '6', '10', '11', '12'],
    owner: 'Spotify',
  },
  {
    id: 'p5', name: 'Late Night Drive', description: 'Perfect soundtrack for the road.',
    cover: 'https://picsum.photos/seed/latenight/300/300', color: '#608108',
    songs: ['1', '9', '10', '11'],
    owner: 'Spotify',
  },
  {
    id: 'p6', name: 'R&B Soul', description: 'Smooth R&B and neo-soul.',
    cover: 'https://picsum.photos/seed/rnbsoul/300/300', color: '#BC5900',
    songs: ['5', '8', '3'],
    owner: 'Spotify',
  },
];

export const albums = [
  {
    id: 'a1', name: 'After Hours', artist: 'The Weeknd', year: 2020,
    cover: 'https://picsum.photos/seed/afterhours/300/300', color: '#E13300',
    songs: ['1'],
  },
  {
    id: 'a2', name: 'SOUR', artist: 'Olivia Rodrigo', year: 2021,
    cover: 'https://picsum.photos/seed/souroliv/300/300', color: '#E8115B',
    songs: ['6', '10'],
  },
  {
    id: 'a3', name: 'Future Nostalgia', artist: 'Dua Lipa', year: 2020,
    cover: 'https://picsum.photos/seed/futnostaliga/300/300', color: '#7358A7',
    songs: ['3'],
  },
  {
    id: 'a4', name: 'Dreamland', artist: 'Glass Animals', year: 2020,
    cover: 'https://picsum.photos/seed/dreamland2/300/300', color: '#148A08',
    songs: ['9'],
  },
  {
    id: 'a5', name: 'Planet Her', artist: 'Doja Cat', year: 2021,
    cover: 'https://picsum.photos/seed/planether/300/300', color: '#BC5900',
    songs: ['8'],
  },
  {
    id: 'a6', name: 'Justice', artist: 'Justin Bieber', year: 2021,
    cover: 'https://picsum.photos/seed/justice2021/300/300', color: '#608108',
    songs: ['5'],
  },
];

export const artists = [
  { id: 'ar1', name: 'The Weeknd', cover: 'https://picsum.photos/seed/weekndar/300/300', genre: 'R&B/Pop', followers: '75M', color: '#E13300' },
  { id: 'ar2', name: 'Olivia Rodrigo', cover: 'https://picsum.photos/seed/olivrode/300/300', genre: 'Pop/Rock', followers: '38M', color: '#E8115B' },
  { id: 'ar3', name: 'Dua Lipa', cover: 'https://picsum.photos/seed/dualipa2/300/300', genre: 'Dance/Pop', followers: '60M', color: '#7358A7' },
  { id: 'ar4', name: 'Ed Sheeran', cover: 'https://picsum.photos/seed/edsheer/300/300', genre: 'Pop/Folk', followers: '80M', color: '#477D95' },
  { id: 'ar5', name: 'Billie Eilish', cover: 'https://picsum.photos/seed/billieei/300/300', genre: 'Alt/Pop', followers: '65M', color: '#503750' },
  { id: 'ar6', name: 'BTS', cover: 'https://picsum.photos/seed/btskpop/300/300', genre: 'K-Pop', followers: '52M', color: '#1E3264' },
];

export const categories = [
  { id: 'c1', name: 'Pop', color: '#E13300', cover: 'https://picsum.photos/seed/catpop/300/300' },
  { id: 'c2', name: 'Hip-Hop', color: '#7358A7', cover: 'https://picsum.photos/seed/cathiphop/300/300' },
  { id: 'c3', name: 'R&B', color: '#BC5900', cover: 'https://picsum.photos/seed/catrnb/300/300' },
  { id: 'c4', name: 'Rock', color: '#477D95', cover: 'https://picsum.photos/seed/catrock/300/300' },
  { id: 'c5', name: 'Electronic', color: '#1E3264', cover: 'https://picsum.photos/seed/catelectro/300/300' },
  { id: 'c6', name: 'Jazz', color: '#608108', cover: 'https://picsum.photos/seed/catjazz/300/300' },
  { id: 'c7', name: 'Classical', color: '#056952', cover: 'https://picsum.photos/seed/catclassical/300/300' },
  { id: 'c8', name: 'K-Pop', color: '#E8115B', cover: 'https://picsum.photos/seed/catkpop/300/300' },
  { id: 'c9', name: 'Indie', color: '#148A08', cover: 'https://picsum.photos/seed/catindie/300/300' },
  { id: 'c10', name: 'Latin', color: '#503750', cover: 'https://picsum.photos/seed/catlatin/300/300' },
];

export const getSongById = (id) => songs.find(s => s.id === id);
export const getPlaylistById = (id) => playlists.find(p => p.id === id);
export const getAlbumById = (id) => albums.find(a => a.id === id);
export const getPlaylistSongs = (playlist) => playlist.songs.map(id => getSongById(id)).filter(Boolean);
export const getAlbumSongs = (album) => album.songs.map(id => getSongById(id)).filter(Boolean);

export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};
