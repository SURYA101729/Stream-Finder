document.addEventListener('DOMContentLoaded', async () => {
  const ui = new window.StreamUI();
  let allMovies = [];
  let currentMovies = [];
  let currentView = 'home'; // home, watchlist, favorites

  // Initialize theme
  const savedTheme = window.StorageManager.getTheme();
  document.documentElement.setAttribute('data-theme', savedTheme);
  ui.updateBadges();

  // Elements
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const themeToggle = document.getElementById('theme-toggle');
  const btnWatchlist = document.getElementById('btn-watchlist');
  const btnFavorites = document.getElementById('btn-favorites');
  const logo = document.querySelector('.logo');
  const resultsTitle = document.getElementById('results-title');
  const closeModalBtn = document.getElementById('close-modal');
  const modal = document.getElementById('movie-modal');

  // Load Initial Data
  allMovies = await window.MovieAPI.getAllMovies();
  currentMovies = [...allMovies];
  
  // Setup filters
  const genres = window.MovieAPI.getGenres();
  const platforms = window.MovieAPI.getPlatforms();
  ui.renderFilters(genres, platforms);

  // Initial render
  sortAndRender();

  // Event Listeners

  // Search
  searchInput.addEventListener('input', window.StreamUtils.debounce(() => {
    applyFiltersAndSearch();
  }, 300));

  // Sort
  sortSelect.addEventListener('change', () => {
    sortAndRender();
  });

  // Filter checkboxes
  document.getElementById('genre-filters').addEventListener('change', () => {
    applyFiltersAndSearch();
  });

  document.getElementById('platform-filters').addEventListener('change', () => {
    applyFiltersAndSearch();
  });

  // Navigation
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    currentView = 'home';
    resultsTitle.textContent = 'Trending Movies';
    resetFilters();
    currentMovies = [...allMovies];
    sortAndRender();
  });

  btnWatchlist.addEventListener('click', () => {
    currentView = 'watchlist';
    resultsTitle.textContent = 'My Watchlist';
    const watchlistIds = window.StorageManager.getWatchlist();
    currentMovies = allMovies.filter(m => watchlistIds.includes(m.id));
    sortAndRender();
  });

  btnFavorites.addEventListener('click', () => {
    currentView = 'favorites';
    resultsTitle.textContent = 'My Favorites';
    const favoriteIds = window.StorageManager.getFavorites();
    currentMovies = allMovies.filter(m => favoriteIds.includes(m.id));
    sortAndRender();
  });

  // Theme Toggle
  themeToggle.addEventListener('click', () => {
    const newTheme = window.StorageManager.toggleTheme();
    themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });

  // Modal Close
  closeModalBtn.addEventListener('click', () => ui.closeModal());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) ui.closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      ui.closeModal();
    }
  });

  // Re-render when list updates from modal
  document.addEventListener('list-updated', () => {
    // If we are currently viewing watchlist or favorites, we should update the view
    if (currentView === 'watchlist') {
      const watchlistIds = window.StorageManager.getWatchlist();
      currentMovies = allMovies.filter(m => watchlistIds.includes(m.id));
    } else if (currentView === 'favorites') {
      const favoriteIds = window.StorageManager.getFavorites();
      currentMovies = allMovies.filter(m => favoriteIds.includes(m.id));
    }
    // Update the icons in the grid even if we are on 'home' view
    sortAndRender();
  });

  // Core Functions

  function applyFiltersAndSearch() {
    const query = searchInput.value.toLowerCase();
    
    const selectedGenres = Array.from(document.querySelectorAll('.filter-genre:checked')).map(cb => cb.value);
    const selectedPlatforms = Array.from(document.querySelectorAll('.filter-platform:checked')).map(cb => cb.value);

    // Start with base data depending on view
    let baseMovies = allMovies;
    if (currentView === 'watchlist') {
      const watchlistIds = window.StorageManager.getWatchlist();
      baseMovies = allMovies.filter(m => watchlistIds.includes(m.id));
    } else if (currentView === 'favorites') {
      const favoriteIds = window.StorageManager.getFavorites();
      baseMovies = allMovies.filter(m => favoriteIds.includes(m.id));
    }

    currentMovies = baseMovies.filter(movie => {
      // Search match (title, cast, director)
      const matchesSearch = !query || 
        movie.title.toLowerCase().includes(query) ||
        movie.director.toLowerCase().includes(query) ||
        movie.cast.some(actor => actor.toLowerCase().includes(query));

      // Genre match
      const matchesGenre = selectedGenres.length === 0 || 
        selectedGenres.some(g => movie.genre.includes(g));

      // Platform match
      const matchesPlatform = selectedPlatforms.length === 0 ||
        selectedPlatforms.some(p => movie.streamingPlatforms.includes(p));

      return matchesSearch && matchesGenre && matchesPlatform;
    });

    sortAndRender();
  }

  function sortAndRender() {
    const sortBy = sortSelect.value;
    
    currentMovies.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularity - a.popularity;
        case 'rating-desc':
          return b.imdbRating - a.imdbRating;
        case 'date-desc':
          return b.releaseYear - a.releaseYear;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    ui.renderMovies(currentMovies);
  }

  function resetFilters() {
    searchInput.value = '';
    document.querySelectorAll('.filter-genre, .filter-platform').forEach(cb => cb.checked = false);
    sortSelect.value = 'popularity';
  }
});
