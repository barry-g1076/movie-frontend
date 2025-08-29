export const MovieDTO = (movie) => {
  return {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    runtime: movie.runtime,
    poster: movie.poster || "N/A",
    genres: movie.genres || [],
    imdbRating: movie.imdbRating || 0,
    isWatched: movie.isWatched || false,
    userRating: movie.userRating || null,
    director: movie.director || "N/A",
    cast: movie.cast || [],
    plot: movie.plot || "N/A",
    collections: movie.collections || [],
  }
}

export const MovieModel = (data) => {
  return {
    id: data.id,
    title: data.title,
    year: data.year,
    runtime: data.runtime,
    poster: data.poster,
    genres: data.genres,
    imdbRating: data.imdbRating,
    isWatched: data.isWatched,
    userRating: data.userRating,
    director: data.director,
    cast: data.cast,
    plot: data.plot,
    collections: data.collections,
  }
}