const animes = [
  { title: "Naruto Shippuden", trailer: "https://www.youtube.com/results?search_query=Naruto+Shippuden+official+trailer" },
  { title: "One Piece", trailer: "https://www.youtube.com/results?search_query=One+Piece+official+trailer" },
  { title: "Attack on Titan", trailer: "https://www.youtube.com/results?search_query=Attack+on+Titan+official+trailer" },
  { title: "Demon Slayer", trailer: "https://www.youtube.com/results?search_query=Demon+Slayer+official+trailer" },
  { title: "Jujutsu Kaisen", trailer: "https://www.youtube.com/results?search_query=Jujutsu+Kaisen+official+trailer" },
  { title: "Death Note", trailer: "https://www.youtube.com/results?search_query=Death+Note+official+trailer" },
  { title: "Bleach: Thousand-Year Blood War", trailer: "https://www.youtube.com/results?search_query=Bleach+Thousand+Year+Blood+War+official+trailer" },
  { title: "Solo Leveling", trailer: "https://www.youtube.com/results?search_query=Solo+Leveling+official+trailer" },
  { title: "Chainsaw Man", trailer: "https://www.youtube.com/results?search_query=Chainsaw+Man+official+trailer" },
  { title: "Spy × Family", trailer: "https://www.youtube.com/results?search_query=Spy+x+Family+official+trailer" },
  { title: "My Hero Academia", trailer: "https://www.youtube.com/results?search_query=My+Hero+Academia+official+trailer" },
  { title: "Tokyo Revengers", trailer: "https://www.youtube.com/results?search_query=Tokyo+Revengers+official+trailer" },
  { title: "Black Clover", trailer: "https://www.youtube.com/results?search_query=Black+Clover+official+trailer" },
  { title: "Hunter × Hunter", trailer: "https://www.youtube.com/results?search_query=Hunter+x+Hunter+official+trailer" },
  { title: "Fullmetal Alchemist: Brotherhood", trailer: "https://www.youtube.com/results?search_query=Fullmetal+Alchemist+Brotherhood+official+trailer" },
  { title: "Vinland Saga", trailer: "https://www.youtube.com/results?search_query=Vinland+Saga+official+trailer" },
  { title: "Blue Lock", trailer: "https://www.youtube.com/results?search_query=Blue+Lock+official+trailer" },
  { title: "Haikyu!!", trailer: "https://www.youtube.com/results?search_query=Haikyu+official+trailer" },
  { title: "Dr. Stone", trailer: "https://www.youtube.com/results?search_query=Dr+Stone+official+trailer" },
  { title: "Frieren: Beyond Journey's End", trailer: "https://www.youtube.com/results?search_query=Frieren+Beyond+Journey%27s+End+official+trailer" }
];

const movies = [
  "Inception", "The Matrix", "Interstellar", "Spider-Man: Across the Spider-Verse", "The Dark Knight",
  "Avengers: Endgame", "The Godfather", "Pulp Fiction", "Forrest Gump", "Fight Club",
  "The Shawshank Redemption", "The Lord of the Rings", "Goodfellas", "The Silence of the Lambs",
  "Se7en", "Star Wars: Episode V", "City of God", "The Green Mile", "Gladiator", "The Departed",
  "The Prestige", "The Lion King", "Apocalypse Now", "Memento", "Alien", "WALL-E", "The Shining",
  "Django Unchained", "The Dark Knight Rises", "Princess Mononoke", "Oldboy", "Citizen Kane",
  "North by Northwest", "Vertigo", "Reservoir Dogs", "Braveheart", "Requiem for a Dream",
  "A Clockwork Orange", "Taxi Driver", "Lawrence of Arabia", "Double Indemnity",
  "Eternal Sunshine of the Spotless Mind", "Amelie", "To Kill a Mockingbird", "Toy Story", "Logan",
  "Full Metal Jacket", "Snatch", "The Sting", "Scarface", "Up", "L.A. Confidential", "Batman Begins",
  "Die Hard", "Raiders of the Lost Ark", "Heat", "A Beautiful Mind", "The Great Escape",
  "Pan's Labyrinth", "The Elephant Man", "Blade Runner", "V for Vendetta", "The Big Lebowski",
  "The Wolf of Wall Street", "No Country for Old Men", "There Will Be Blood", "Fargo",
  "Catch Me If You Can", "Shutter Island", "The Truman Show", "Jurassic Park", "The Sixth Sense",
  "Kill Bill", "Finding Nemo", "The Terminator", "Terminator 2", "Mad Max: Fury Road",
  "The Grand Budapest Hotel", "Gone Girl", "Prisoners", "The Social Network", "Zodiac",
  "Nightcrawler", "Drive", "La La Land", "Whiplash", "Black Swan", "Parasite", "Joker",
  "1917", "Avengers: Infinity War", "Coco", "Dune", "Oppenheimer", "Barbie", "Tenet"
];

const seriesData = [
  { title: "Stranger Things", genre: "Sci-Fi", trailer: "https://www.youtube.com/results?search_query=Stranger+Things+official+trailer" },
  { title: "Squid Game", genre: "Thriller", trailer: "https://www.youtube.com/results?search_query=Squid+Game+official+trailer" },
  { title: "Wednesday", genre: "Fantasy", trailer: "https://www.youtube.com/results?search_query=Wednesday+official+trailer" },
  { title: "Money Heist", genre: "Crime", trailer: "https://www.youtube.com/results?search_query=Money+Heist+official+trailer" },
  { title: "Breaking Bad", genre: "Crime", trailer: "https://www.youtube.com/results?search_query=Breaking+Bad+official+trailer" },
  { title: "Game of Thrones", genre: "Fantasy", trailer: "https://www.youtube.com/results?search_query=Game+of+Thrones+official+trailer" },
  { title: "The Last of Us", genre: "Drama", trailer: "https://www.youtube.com/results?search_query=The+Last+of+Us+official+trailer" },
  { title: "The Boys", genre: "Action", trailer: "https://www.youtube.com/results?search_query=The+Boys+official+trailer" },
  { title: "Loki", genre: "Action", trailer: "https://www.youtube.com/results?search_query=Loki+official+trailer" },
  { title: "The Witcher", genre: "Fantasy", trailer: "https://www.youtube.com/results?search_query=The+Witcher+official+trailer" },
  { title: "Alice in Borderland", genre: "Thriller", trailer: "https://www.youtube.com/results?search_query=Alice+in+Borderland+official+trailer" },
  { title: "All of Us Are Dead", genre: "Horror", trailer: "https://www.youtube.com/results?search_query=All+of+Us+Are+Dead+official+trailer" },
  { title: "Dark", genre: "Mystery", trailer: "https://www.youtube.com/results?search_query=Dark+Netflix+official+trailer" },
  { title: "Peaky Blinders", genre: "Crime", trailer: "https://www.youtube.com/results?search_query=Peaky+Blinders+official+trailer" },
  { title: "The Queen's Gambit", genre: "Drama", trailer: "https://www.youtube.com/results?search_query=The+Queen%27s+Gambit+official+trailer" },
  { title: "House of the Dragon", genre: "Fantasy", trailer: "https://www.youtube.com/results?search_query=House+of+the+Dragon+official+trailer" },
  { title: "The Sandman", genre: "Fantasy", trailer: "https://www.youtube.com/results?search_query=The+Sandman+official+trailer" },
  { title: "Reacher", genre: "Action", trailer: "https://www.youtube.com/results?search_query=Reacher+official+trailer" },
  { title: "The Bear", genre: "Comedy", trailer: "https://www.youtube.com/results?search_query=The+Bear+official+trailer" },
  { title: "The Night Agent", genre: "Action", trailer: "https://www.youtube.com/results?search_query=The+Night+Agent+official+trailer" }
];

const animePlatforms = ['hianime', 'miruro'];
const moviePlatforms = ['netflix', 'netmirror', 'prime video', 'jiohotstar'];

const allGenres = ["Action", "Sci-Fi", "Thriller", "Adventure", "Drama", "Animation", "Crime", "Comedy", "Romance", "Horror", "Mystery", "Fantasy"];
const allDirectors = ["Christopher Nolan", "Steven Spielberg", "Quentin Tarantino", "Martin Scorsese", "Hayao Miyazaki", "David Fincher", "Denis Villeneuve", "James Cameron", "Makoto Shinkai"];
const allActors = ["Leonardo DiCaprio", "Brad Pitt", "Tom Hanks", "Robert De Niro", "Morgan Freeman", "Christian Bale", "Keanu Reeves", "Scarlett Johansson", "Natalie Portman", "Tom Cruise", "Cillian Murphy", "Margot Robbie", "Zendaya"];

const getRandom = (arr, num) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
};

// Generate Data
let MOCK_MOVIES = [];
let idCounter = 1;

animes.forEach(anime => {
  MOCK_MOVIES.push({
    id: `m${idCounter++}`,
    title: anime.title,
    poster: `https://tse1.mm.bing.net/th?q=anime+poster+${encodeURIComponent(anime.title)}`,
    backdrop: `https://tse2.mm.bing.net/th?q=anime+wallpaper+${encodeURIComponent(anime.title)}`,
    synopsis: `An epic anime journey about ${anime.title}. Exploring themes of friendship, action, and adventure.`,
    releaseYear: Math.floor(Math.random() * (2024 - 1980 + 1)) + 1980,
    genre: ["Animation", ...getRandom(allGenres, 2)],
    imdbRating: (Math.random() * (9.5 - 7.0) + 7.0).toFixed(1),
    cast: getRandom(allActors, 3),
    director: getRandom(allDirectors, 1)[0],
    runtime: Math.floor(Math.random() * (150 - 24 + 1)) + 24,
    language: "Japanese",
    trailer: anime.trailer,
    streamingPlatforms: getRandom(animePlatforms, Math.floor(Math.random() * 2) + 1),
    popularity: Math.floor(Math.random() * 100)
  });
});

seriesData.forEach(series => {
  MOCK_MOVIES.push({
    id: `m${idCounter++}`,
    title: series.title,
    poster: `https://tse1.mm.bing.net/th?q=tv+series+poster+${encodeURIComponent(series.title)}`,
    backdrop: `https://tse2.mm.bing.net/th?q=tv+series+wallpaper+${encodeURIComponent(series.title)}`,
    synopsis: `The incredible story of ${series.title}. A cinematic masterpiece filled with drama, action, and suspense.`,
    releaseYear: Math.floor(Math.random() * (2024 - 2000 + 1)) + 2000,
    genre: [series.genre, ...getRandom(allGenres, 1)],
    imdbRating: (Math.random() * (9.5 - 7.5) + 7.5).toFixed(1),
    cast: getRandom(allActors, 3),
    director: getRandom(allDirectors, 1)[0],
    runtime: Math.floor(Math.random() * (60 - 40 + 1)) + 40,
    language: "English",
    trailer: series.trailer,
    streamingPlatforms: getRandom(moviePlatforms, Math.floor(Math.random() * 3) + 1),
    popularity: Math.floor(Math.random() * 100)
  });
});

movies.forEach(title => {
  MOCK_MOVIES.push({
    id: `m${idCounter++}`,
    title: title,
    poster: `https://tse1.mm.bing.net/th?q=movie+poster+${encodeURIComponent(title)}`,
    backdrop: `https://tse2.mm.bing.net/th?q=movie+wallpaper+${encodeURIComponent(title)}`,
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
