// Mock data for demonstration

export const mockMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    year: 2008,
    runtime: 152,
    poster: "/images/the-dark-knight-inspired-poster.png",
    genres: ["Action", "Crime", "Drama"],
    imdbRating: 9.0,
    rtRating: 94,
    isWatched: false,
    userRating: null,
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    watchedDate: null,
    collections: ["Watchlist"],
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    runtime: 148,
    poster: "/images/inception-inspired-poster.png",
    genres: ["Sci-Fi", "Thriller"],
    imdbRating: 8.8,
    rtRating: 87,
    isWatched: true,
    userRating: 5,
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
    plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    watchedDate: "2024-01-15",
    collections: ["Favorite Sci-Fi"],
  },
  {
    id: 3,
    title: "Pulp Fiction",
    year: 1994,
    runtime: 154,
    poster: "/images/pulp-fiction-poster.png",
    genres: ["Crime", "Drama"],
    imdbRating: 8.9,
    rtRating: 92,
    isWatched: false,
    userRating: null,
    director: "Quentin Tarantino",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
    plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    watchedDate: null,
    collections: ["90s Action Movies"],
  },
  {
    id: 4,
    title: "The Matrix",
    year: 1999,
    runtime: 136,
    poster: "/images/matrix-movie-poster.png",
    genres: ["Sci-Fi", "Action"],
    imdbRating: 8.7,
    rtRating: 88,
    isWatched: true,
    userRating: 4,
    director: "The Wachowskis",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    plot: "A computer programmer is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.",
    watchedDate: "2024-02-20",
    collections: ["Favorite Sci-Fi", "90s Action Movies"],
  },
  {
    id: 5,
    title: "Goodfellas",
    year: 1990,
    runtime: 146,
    poster: "/images/goodfellas-poster.png",
    genres: ["Crime", "Drama"],
    imdbRating: 8.7,
    rtRating: 96,
    isWatched: true,
    userRating: 5,
    director: "Martin Scorsese",
    cast: ["Robert De Niro", "Ray Liotta", "Joe Pesci"],
    plot: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.",
    watchedDate: "2024-01-10",
    collections: ["90s Action Movies"],
  },
]

export const initialCollections = [
  { name: "Watchlist", count: 0, isSystem: true },
  { name: "Watched History", count: 0, isSystem: true },
  { name: "90s Action Movies", count: 0, isSystem: false },
  { name: "Favorite Sci-Fi", count: 0, isSystem: false },
]


export const generateSearchSuggestions = (query) => {
  if (!query.trim()) return []

  const suggestions = []
  const lowerQuery = query.toLowerCase()

  // Movie title suggestions
  mockMovies.forEach((movie) => {
    if (movie.title.toLowerCase().includes(lowerQuery)) {
      suggestions.push({
        id: `movie-${movie.id}`,
        type: "movie",
        text: movie.title,
        subtitle: `${movie.year} • ${movie.director}`,
      })
    }
  })

  // Director suggestions
  const directors = [...new Set(mockMovies.map((m) => m.director))]
  directors.forEach((director) => {
    if (director.toLowerCase().includes(lowerQuery)) {
      const movieCount = mockMovies.filter((m) => m.director === director).length
      suggestions.push({
        id: `director-${director}`,
        type: "director",
        text: director,
        subtitle: `Director • ${movieCount} movie${movieCount > 1 ? "s" : ""}`,
      })
    }
  })

  // Actor suggestions
  const actors = [...new Set(mockMovies.flatMap((m) => m.cast))]
  actors.forEach((actor) => {
    if (actor.toLowerCase().includes(lowerQuery)) {
      const movieCount = mockMovies.filter((m) => m.cast.includes(actor)).length
      suggestions.push({
        id: `actor-${actor}`,
        type: "actor",
        text: actor,
        subtitle: `Actor • ${movieCount} movie${movieCount > 1 ? "s" : ""}`,
      })
    }
  })

  return suggestions.slice(0, 8) // Limit to 8 suggestions
}