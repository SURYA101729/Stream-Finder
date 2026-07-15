# StreamFinder

StreamFinder is a fully responsive, single-page web application that allows users to search for movies, view detailed information, and discover which streaming platforms host them. Built purely with HTML, CSS, and Vanilla JavaScript (ES6+), it features a local mock database, advanced filtering, dark mode, and local storage persistence for a watchlist and favorites.

## Features
- **Responsive Design**: Mobile-first architecture, beautiful on all screen sizes.
- **Dark/Light Mode**: User preference saved to Local Storage.
- **Search & Filters**: Real-time search by title, actor, or director. Filter by genre, year, rating, runtime, and streaming platforms.
- **Detailed Movie Information**: Extensive modal view with trailer links and "Where to Watch" badges.
- **Watchlist & Favorites**: Persistent saving using Local Storage.
- **Sorting**: Order results by rating, release date, popularity, or alphabetically.
- **Modern UI**: Smooth animations, toast notifications, skeleton loaders, and interactive components.

## Tech Stack
- **HTML5**: Semantic markup and accessibility.
- **CSS3**: Custom variables, Grid, Flexbox, hover effects, no frameworks.
- **JavaScript (ES6+)**: Vanilla JS, modules, localStorage, modern syntax.

## Setup Instructions
1. Clone or download the repository.
2. Open `index.html` in your modern web browser, or use a local development server (e.g., Live Server extension in VS Code, `python -m http.server`, etc.).
3. No API keys or backend installation required!

## Project Structure
```
project/
├── index.html
├── README.md
├── css/
│   ├── styles.css
│   └── variables.css
├── js/
│   ├── main.js
│   ├── api.js
│   ├── ui.js
│   ├── storage.js
│   └── utils.js
```
