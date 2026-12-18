export interface LyricLine {
  time: number;
  text: string;
}

export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: number;
  mood: string;
  genre: string;
  glowPrimary?: string;
  glowSecondary?: string;
  cover: string;
  audioUrl?: string;
  lyrics?: LyricLine[];
  isCustom?: boolean;
}

export const MOODS = ['All', 'Belajar', 'Santai', 'Olahraga', 'Tidur', 'Semangat', 'Fokus'];

// Pemetaan mood → genre yang terasosiasi
export const MOOD_GENRES: Record<string, string[]> = {
  'All':        [],
  'Belajar':    ['Indie', 'Jazz', 'Instrumental'],
  'Santai':     ['R&B', 'Jazz', 'Indie', 'Pop'],
  'Olahraga':   ['Hip-Hop / Rap', 'Rock', 'EDM'],
  'Tidur':      ['Jazz', 'Instrumental', 'Indie'],
  'Semangat':   ['Hip-Hop / Rap', 'EDM', 'Pop', 'K-Pop', 'Latin'],
  'Fokus':      ['Indie', 'Jazz', 'Instrumental', 'Rock'],
};

// Lagu bawaan dihapus — katalog kini sepenuhnya berasal dari Supabase / unggahan Admin.
export const TRACKS: Track[] = [];

export const GENRES = [
  { id: 1,  name: "Pop",         gradient: "from-pink-500 to-rose-600",     image: "https://images.unsplash.com/photo-1493225457224-eda0e6fd1463?auto=format&fit=crop&w=150&q=80" },
  { id: 2,  name: "Hip-Hop / Rap", gradient: "from-orange-500 to-amber-700", image: "https://images.unsplash.com/photo-1547355253-ff0740f859b4?auto=format&fit=crop&w=150&q=80" },
  { id: 3,  name: "R&B",         gradient: "from-purple-600 to-violet-800", image: "https://images.unsplash.com/photo-1516280440502-61f00a98f5b4?auto=format&fit=crop&w=150&q=80" },
  { id: 4,  name: "Rock",        gradient: "from-red-600 to-stone-800",     image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=150&q=80" },
  { id: 5,  name: "EDM",         gradient: "from-cyan-400 to-blue-600",     image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=150&q=80" },
  { id: 6,  name: "Indie",       gradient: "from-emerald-400 to-teal-600",  image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=150&q=80" },
  { id: 7,  name: "K-Pop",       gradient: "from-fuchsia-500 to-pink-700",  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" },
  { id: 8,  name: "Latin",       gradient: "from-yellow-500 to-orange-600", image: "https://images.unsplash.com/photo-1504898770365-14faca6a7320?auto=format&fit=crop&w=150&q=80" },
  { id: 9,  name: "Jazz",        gradient: "from-slate-600 to-zinc-800",    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=150&q=80" },
  { id: 10, name: "Country",     gradient: "from-amber-600 to-yellow-800",  image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=150&q=80" },
];

export const LIBRARY_ALBUMS = [
  { id: 1, title: "Echoes", artist: "Elegy", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" },
  { id: 2, title: "Midnight", artist: "The Ethereal", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80" },
  { id: 3, title: "Grid", artist: "CyberSynth", cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=300&q=80" },
  { id: 4, title: "Horizons", artist: "Aura", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80" },
  { id: 5, title: "Abstract", artist: "Melo", cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=300&q=80" },
  { id: 6, title: "Voyage", artist: "Stellar", cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80" },
];

export const LIBRARY_PLAYLISTS = [
  { id: 1, title: "Synthwave Essentials", description: "Curated retro synth beats", trackCount: 16, cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=300&q=80" },
  { id: 2, title: "Deep Midnight Chill", description: "Smooth downtempo & ambient", trackCount: 24, cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80" },
  { id: 3, title: "Coding & Concentration", description: "Low frequency flow state audio", trackCount: 30, cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" },
  { id: 4, title: "Night Expressway", description: "Atmospheric electronic journeys", trackCount: 12, cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80" },
  { id: 5, title: "Euphoric Dreams", description: "Warm pads and gentle bass", trackCount: 22, cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=300&q=80" },
  { id: 6, title: "Acoustic Serenity", description: "Melodic guitars & peaceful moods", trackCount: 18, cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80" },
];

export const LIBRARY_ARTISTS = [
  { id: 1, name: "Elegy", genre: "Ambient & Electronic", monthlyListeners: "1.2M listeners", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
  { id: 2, name: "The Ethereal", genre: "Dream Pop & Ambient", monthlyListeners: "890K listeners", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
  { id: 3, name: "CyberSynth", genre: "Synthwave & Darksynth", monthlyListeners: "2.4M listeners", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80" },
  { id: 4, name: "Aura", genre: "Lo-Fi & Downtempo", monthlyListeners: "940K listeners", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80" },
  { id: 5, name: "Melo", genre: "Chillhop & Beats", monthlyListeners: "620K listeners", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80" },
  { id: 6, name: "Stellar", genre: "Neo-Classical Ambient", monthlyListeners: "1.8M listeners", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80" },
];

export const CUSTOM_TRACKS_STORAGE_KEY = 'melosync_custom_tracks';

export const getCustomTracks = (): Track[] => {
  try {
    const raw = localStorage.getItem(CUSTOM_TRACKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveCustomTracks = (tracks: Track[]) => {
  try {
    localStorage.setItem(CUSTOM_TRACKS_STORAGE_KEY, JSON.stringify(tracks));
  } catch (e) {
    console.error('Failed to save custom tracks to localStorage:', e);
  }
};

