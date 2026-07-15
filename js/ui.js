class UI {
  constructor() {
    this.movieGrid = document.getElementById('movie-grid');
    this.emptyState = document.getElementById('empty-state');
    this.resultsCount = document.getElementById('results-count');
    this.modal = document.getElementById('movie-modal');
    this.modalBody = document.getElementById('modal-body');
    this.toastContainer = document.getElementById('toast-container');
    this.watchlistCount = document.getElementById('watchlist-count');
    this.favoritesCount = document.getElementById('favorites-count');
  }

  updateBadges() {
    this.watchlistCount.textContent = window.StorageManager.getWatchlist().length;
    this.favoritesCount.textContent = window.StorageManager.getFavorites().length;
  }

  renderMovies(movies) {
    this.movieGrid.innerHTML = '';
    
    if (movies.length === 0) {
      this.movieGrid.classList.add('hidden');
      this.emptyState.classList.remove('hidden');
      this.resultsCount.textContent = '0 movies found';
      return;
    }

    this.movieGrid.classList.remove('hidden');
    this.emptyState.classList.add('hidden');
    this.resultsCount.textContent = `${movies.length} movies found`;

    movies.forEach(movie => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.dataset.id = movie.id;

      const isWatchlist = window.StorageManager.isInWatchlist(movie.id);
      const isFav = window.StorageManager.isFavorite(movie.id);

      const platformsHtml = movie.streamingPlatforms.map(p => 
        `<span class="platform-badge platform-${p}">${p.toUpperCase()}</span>`
      ).join('');

      card.innerHTML = `
        <div class="card-image">
          <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
          <div class="rating-badge">
            <i class="fa-solid fa-star"></i> ${movie.imdbRating}
          </div>
          <div class="card-actions">
            <button class="action-btn btn-fav ${isFav ? 'active' : ''}" data-action="fav" data-id="${movie.id}" aria-label="Favorite">
              <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <button class="action-btn btn-watch ${isWatchlist ? 'active' : ''}" data-action="watch" data-id="${movie.id}" aria-label="Watchlist">
              <i class="fa-${isWatchlist ? 'solid' : 'regular'} fa-bookmark"></i>
            </button>
          </div>
        </div>
        <div class="card-content">
          <h3 class="card-title">${movie.title}</h3>
          <div class="card-info">
            ${movie.releaseYear} • ${movie.genre[0]}
          </div>
          <div class="platform-badges">
            ${platformsHtml}
          </div>
        </div>
      `;

      // Event listeners for actions (prevent opening modal when clicking actions)
      const btnFav = card.querySelector('.btn-fav');
      const btnWatch = card.querySelector('.btn-watch');

      btnFav.addEventListener('click', (e) => {
        e.stopPropagation();
        const added = window.StorageManager.toggleFavorite(movie.id);
        btnFav.classList.toggle('active');
        btnFav.innerHTML = `<i class="fa-${added ? 'solid' : 'regular'} fa-heart"></i>`;
        this.updateBadges();
        this.showToast(added ? 'Added to Favorites' : 'Removed from Favorites', added ? 'success' : 'info');
      });

      btnWatch.addEventListener('click', (e) => {
        e.stopPropagation();
        const added = window.StorageManager.toggleWatchlist(movie.id);
        btnWatch.classList.toggle('active');
        btnWatch.innerHTML = `<i class="fa-${added ? 'solid' : 'regular'} fa-bookmark"></i>`;
        this.updateBadges();
        this.showToast(added ? 'Added to Watchlist' : 'Removed from Watchlist', added ? 'success' : 'info');
      });

      card.addEventListener('click', () => this.openModal(movie));

      this.movieGrid.appendChild(card);
    });
  }

  openModal(movie) {
    const isWatchlist = window.StorageManager.isInWatchlist(movie.id);
    const isFav = window.StorageManager.isFavorite(movie.id);
    const runtime = window.StreamUtils.formatRuntime(movie.runtime);
    const stars = window.StreamUtils.generateStars(movie.imdbRating);
    
    const platformsHtml = movie.streamingPlatforms.map(p => 
      `<span class="platform-badge platform-${p}">${p.toUpperCase()}</span>`
    ).join('');

    this.modalBody.innerHTML = `
      <div class="modal-backdrop" style="background-image: url('${movie.backdrop}')"></div>
      <div class="modal-info-container">
        <img src="${movie.poster}" alt="${movie.title}" class="modal-poster">
        <div class="modal-details">
          <h2 class="modal-title">${movie.title}</h2>
          <div class="modal-meta">
            <span>${movie.releaseYear}</span>
            <span>•</span>
            <span>${runtime}</span>
            <span>•</span>
            <span>${movie.language}</span>
          </div>
          <div class="modal-meta" style="color: #f5c518;">
            ${stars} <span style="color: var(--text-secondary); margin-left: 8px;">${movie.imdbRating}/10</span>
          </div>
          <p class="modal-synopsis">${movie.synopsis}</p>
          <div class="modal-cast">
            <strong>Director:</strong> ${movie.director}<br>
            <strong>Cast:</strong> ${movie.cast.join(', ')}<br>
            <strong>Genre:</strong> ${movie.genre.join(', ')}
          </div>
          
          <div class="modal-buttons">
            <a href="${movie.trailer}" target="_blank" class="btn btn-primary">
              <i class="fa-solid fa-play"></i> Watch Trailer
            </a>
            <button class="btn btn-secondary btn-modal-watch" data-id="${movie.id}">
              <i class="fa-${isWatchlist ? 'solid' : 'regular'} fa-bookmark"></i>
              ${isWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
            <button class="btn btn-secondary btn-modal-fav" data-id="${movie.id}">
              <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
              ${isFav ? 'Favorited' : 'Add to Favorites'}
            </button>
          </div>
          
          <div class="modal-where-to-watch">
            <h3>Where to Watch</h3>
            <div class="modal-platforms">
              ${platformsHtml || '<span style="color: var(--text-secondary)">Not available on streaming</span>'}
            </div>
          </div>
        </div>
      </div>
    `;

    // Add listeners for modal buttons
    const btnModalWatch = this.modalBody.querySelector('.btn-modal-watch');
    const btnModalFav = this.modalBody.querySelector('.btn-modal-fav');

    btnModalWatch.addEventListener('click', () => {
      const added = window.StorageManager.toggleWatchlist(movie.id);
      btnModalWatch.innerHTML = `<i class="fa-${added ? 'solid' : 'regular'} fa-bookmark"></i> ${added ? 'In Watchlist' : 'Add to Watchlist'}`;
      this.updateBadges();
      this.showToast(added ? 'Added to Watchlist' : 'Removed from Watchlist', added ? 'success' : 'info');
      // Re-render to update grid icons
      const customEvent = new CustomEvent('list-updated');
      document.dispatchEvent(customEvent);
    });

    btnModalFav.addEventListener('click', () => {
      const added = window.StorageManager.toggleFavorite(movie.id);
      btnModalFav.innerHTML = `<i class="fa-${added ? 'solid' : 'regular'} fa-heart"></i> ${added ? 'Favorited' : 'Add to Favorites'}`;
      this.updateBadges();
      this.showToast(added ? 'Added to Favorites' : 'Removed from Favorites', added ? 'success' : 'info');
      const customEvent = new CustomEvent('list-updated');
      document.dispatchEvent(customEvent);
    });

    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
    // Clear content after animation
    setTimeout(() => {
      if(!this.modal.classList.contains('active')) {
        this.modalBody.innerHTML = '';
      }
    }, 300);
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    
    this.toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  renderFilters(genres, platforms) {
    const genreContainer = document.getElementById('genre-filters');
    const platformContainer = document.getElementById('platform-filters');

    genreContainer.innerHTML = genres.map(g => `
      <label>
        <input type="checkbox" value="${g}" class="filter-genre"> ${g}
      </label>
    `).join('');

    platformContainer.innerHTML = platforms.map(p => `
      <label>
        <input type="checkbox" value="${p}" class="filter-platform"> 
        <span style="text-transform: capitalize;">${p}</span>
      </label>
    `).join('');
  }
}

window.StreamUI = UI;
