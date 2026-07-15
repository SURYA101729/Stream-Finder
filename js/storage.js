const STORAGE_KEYS = {
  WATCHLIST: 'streamfinder_watchlist',
  FAVORITES: 'streamfinder_favorites',
  THEME: 'streamfinder_theme'
};

class StorageManager {
  // Theme Methods
  static getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  }

  static setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }

  static toggleTheme() {
    const current = this.getTheme();
    const newTheme = current === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    return newTheme;
  }

  // Watchlist Methods
  static getWatchlist() {
    const data = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
    return data ? JSON.parse(data) : [];
  }

  static toggleWatchlist(movieId) {
    let watchlist = this.getWatchlist();
    let added = false;
    
    if (watchlist.includes(movieId)) {
      watchlist = watchlist.filter(id => id !== movieId);
    } else {
      watchlist.push(movieId);
      added = true;
    }
    
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
    return added;
  }

  static isInWatchlist(movieId) {
    return this.getWatchlist().includes(movieId);
  }

  // Favorites Methods
  static getFavorites() {
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  }

  static toggleFavorite(movieId) {
    let favorites = this.getFavorites();
    let added = false;
    
    if (favorites.includes(movieId)) {
      favorites = favorites.filter(id => id !== movieId);
    } else {
      favorites.push(movieId);
      added = true;
    }
    
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    return added;
  }

  static isFavorite(movieId) {
    return this.getFavorites().includes(movieId);
  }
}

window.StorageManager = StorageManager;
