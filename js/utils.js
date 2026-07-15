// Debounce function to limit how often a function executes
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

// Format runtime from minutes to hours and minutes (e.g., 148 -> 2h 28m)
function formatRuntime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

// Generate stars for rating
function generateStars(rating) {
  // rating is usually out of 10 for IMDb, let's scale to 5 stars
  const scaledRating = rating / 2;
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= scaledRating) {
      html += '<i class="fa-solid fa-star" style="color: #f5c518;"></i>';
    } else if (i - 0.5 <= scaledRating) {
      html += '<i class="fa-solid fa-star-half-stroke" style="color: #f5c518;"></i>';
    } else {
      html += '<i class="fa-regular fa-star" style="color: #ccc;"></i>';
    }
  }
  return html;
}

// Export for module usage (if using type="module") or attach to window
window.StreamUtils = {
  debounce,
  formatRuntime,
  generateStars
};
