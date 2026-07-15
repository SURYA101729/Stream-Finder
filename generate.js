const fs = require('fs');

const animes = [
  "Attack on Titan", "Death Note", "Naruto", "One Piece", "Fullmetal Alchemist: Brotherhood",
  "My Hero Academia", "Demon Slayer", "Jujutsu Kaisen", "Hunter x Hunter", "Steins;Gate",
  "Cowboy Bebop", "Neon Genesis Evangelion", "Spirited Away", "Your Name", "Akira",
  "Dragon Ball Z", "Tokyo Ghoul", "Sword Art Online", "One Punch Man", "Bleach"
];

const movies = [
  "Inception", "The Matrix", "Interstellar", "Spider-Man: Across the Spider-Verse", "The Dark Knight",
  "Avengers: Endgame", "The Godfather", "Pulp Fiction", "Forrest Gump", "Fight Club",
  "The Shawshank Redemption", "The Lord of the Rings: The Return of the King", "Goodfellas",
  "The Silence of the Lambs", "Se7en", "Star Wars: Episode V", "City of God", "The Green Mile",
  "Gladiator", "The Departed", "The Prestige", "The Lion King", "Apocalypse Now", "Memento",
  "Alien", "WALL-E", "The Shining", "Django Unchained", "The Dark Knight Rises", "Princess Mononoke",
  "Oldboy", "Once Upon a Time in America", "Witness for the Prosecution", "Das Boot", "Citizen Kane",
  "North by Northwest", "Vertigo", "Reservoir Dogs", "Braveheart", "Requiem for a Dream",
  "A Clockwork Orange", "Taxi Driver", "Lawrence of Arabia", "Double Indemnity",
  "Eternal Sunshine of the Spotless Mind", "Amelie", "To Kill a Mockingbird", "Toy Story", "Logan",
  "Full Metal Jacket", "Snatch", "The Sting", "Scarface", "Up", "L.A. Confidential", "Batman Begins",
  "Die Hard", "Raiders of the Lost Ark", "Heat", "A Beautiful Mind", "The Great Escape",
  "Pan's Labyrinth", "The Elephant Man", "Blade Runner", "V for Vendetta", "The Big Lebowski",
  "The Wolf of Wall Street", "No Country for Old Men", "There Will Be Blood", "Fargo",
  "Catch Me If You Can", "Shutter Island", "The Truman Show", "Jurassic Park", "The Sixth Sense",
  "Kill Bill: Vol. 1", "Finding Nemo", "The Terminator", "Terminator 2", "Mad Max: Fury Road",
  "The Grand Budapest Hotel", "Gone Girl", "Prisoners", "The Social Network", "Zodiac",
  "Nightcrawler", "Drive", "La La Land", "Whiplash", "Black Swan", "Parasite", "Joker",
  "1917", "Avengers: Infinity War", "Spider-Man: Into the Spider-Verse", "Coco", "Your Name"
];

const animePlatforms = ['hianime', 'miruro'];
const moviePlatforms = ['netflix', 'netmirror', 'prime video', 'jio hotstar'];

const allGenres = ["Action", "Sci-Fi", "Thriller", "Adventure", "Drama", "Animation", "Crime", "Comedy", "Romance", "Horror", "Mystery", "Fantasy"];
const allDirectors = ["Christopher Nolan", "Steven Spielberg", "Quentin Tarantino", "Martin Scorsese", "Hayao Miyazaki", "David Fincher", "Denis Villeneuve", "James Cameron"];
const allActors = ["Leonardo DiCaprio", "Brad Pitt", "Tom Hanks", "Robert De Niro", "Morgan Freeman", "Christian Bale", "Keanu Reeves", "Scarlett Johansson", "Natalie Portman", "Tom Cruise"];

const getRandom = (arr, num) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
};

let moviesData = [];
let idCounter = 1;

// Generate Animes
animes.forEach(title => {
  const isMovie = Math.random() > 0.5;
  moviesData.push({
    id: `m${idCounter++}`,
    title: title,
    poster: `https://picsum.photos/seed/${idCounter}/600/900`,
    backdrop: `https://picsum.photos/seed/${idCounter}bd/1200/600`,
    synopsis: `An epic anime journey about ${title}. Exploring themes of friendship, action, and adventure.`,
    releaseYear: Math.floor(Math.random() * (2024 - 1980 + 1)) + 1980,
    genre: ["Animation", ...getRandom(allGenres, 2)],
    imdbRating: (Math.random() * (9.5 - 7.0) + 7.0).toFixed(1),
    cast: getRandom(allActors, 3),
    director: getRandom(allDirectors, 1)[0],
    runtime: Math.floor(Math.random() * (150 - 24 + 1)) + 24, // 24m for ep, or movie length
    language: "Japanese",
    trailer: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    streamingPlatforms: getRandom(animePlatforms, Math.floor(Math.random() * 2) + 1),
    popularity: Math.floor(Math.random() * 100)
  });
});

// Generate Movies/Series
movies.forEach(title => {
  moviesData.push({
    id: `m${idCounter++}`,
    title: title,
    poster: `https://picsum.photos/seed/${idCounter}/600/900`,
    backdrop: `https://picsum.photos/seed/${idCounter}bd/1200/600`,
    synopsis: `The incredible story of ${title}. A cinematic masterpiece filled with drama, action, and suspense.`,
    releaseYear: Math.floor(Math.random() * (2024 - 1970 + 1)) + 1970,
    genre: getRandom(allGenres, 3),
    imdbRating: (Math.random() * (9.5 - 6.5) + 6.5).toFixed(1),
    cast: getRandom(allActors, 3),
    director: getRandom(allDirectors, 1)[0],
    runtime: Math.floor(Math.random() * (200 - 90 + 1)) + 90,
    language: "English",
    trailer: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    streamingPlatforms: getRandom(moviePlatforms, Math.floor(Math.random() * 3) + 1),
    popularity: Math.floor(Math.random() * 100)
  });
});

const output = `const MOCK_MOVIES = ${JSON.stringify(moviesData, null, 2)};

class MovieAPI {
  static async getAllMovies() {
    return new Promise(resolve => {
      setTimeout(() => resolve([...MOCK_MOVIES]), 300);
    });
  }

  static async getMovieById(id) {
    return new Promise(resolve => {
      setTimeout(() => {
        const movie = MOCK_MOVIES.find(m => m.id === id);
        resolve(movie || null);
      }, 100);
    });
  }

  static getGenres() {
    const genres = new Set();
    MOCK_MOVIES.forEach(movie => {
      movie.genre.forEach(g => genres.add(g));
    });
    return Array.from(genres).sort();
  }

  static getPlatforms() {
    const platforms = new Set();
    MOCK_MOVIES.forEach(movie => {
      movie.streamingPlatforms.forEach(p => platforms.add(p));
    });
    return Array.from(platforms).sort();
  }
}

window.MovieAPI = MovieAPI;
`;

fs.writeFileSync('js/api.js', output, 'utf8');
console.log('Successfully generated over 100 movies in js/api.js');
