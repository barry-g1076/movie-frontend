import axios from 'axios';
import { ref } from 'vue';
import { generateSearchSuggestions } from '@/data.js'

const API_BASE_URL = 'http://127.0.0.1:8000/api';


// Improved movie formatter for the specific API structure
export const movieFormater = (movies) => {
  if (!movies || !Array.isArray(movies)) {
    console.warn('Invalid movies data provided:', movies);
    return [];
  }

  return movies.map(movie => {
    if (!movie || typeof movie !== 'object') {
      console.warn('Invalid movie data:', movie);
      return null;
    }

    try {
      return {
        id: movie.id || Math.random().toString(36).substr(2, 9),
        title: movie.primaryTitle || 'Unknown Title',
        year: movie.startYear || 'N/A',
        runtime: formatRuntime(movie.runtimeSeconds),
        poster: movie.primaryImage?.url || 'N/A',
        genres: movie.genres || [],
        imdbRating: movie.rating?.aggregateRating || 0,
        isWatched: false,
        userRating: null,
        director: 'N/A', // The example data doesn't show directors field
        cast: [], // The example data doesn't show cast field
        plot: movie.plot || 'No plot available',
        collections: [],
        type: movie.type || 'unknown',
        originalTitle: movie.originalTitle || movie.primaryTitle || 'Unknown Title'
      };
    } catch (error) {
      console.warn('Error formatting movie:', movie, error);
      return null;
    }
  }).filter(movie => movie !== null);
};

// Helper function to format runtime
const formatRuntime = (runtimeSeconds) => {
  if (!runtimeSeconds) return 'N/A';
  
  const minutes = Math.floor(runtimeSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }
  return `${minutes}m`;
};

function objectToQueryString(obj) {
  const params = new URLSearchParams();
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) {
      params.append(key, value);
    }
  });
  
  return params.toString();
}

// Updated fetchMovies function with the correct data path
export async function fetchMovies() {
  try {
    const response = await axios.get(`${API_BASE_URL}/user-movies`);
    const data = response.data.data;

    // Extract movies from the correct path based on the example data
    const movies = data?.titles || [];
    
    return movieFormater(movies);
  } catch (error) {
    console.error('Failed to fetch movies:', error);
    throw new Error('Failed to fetch movies');
  }
}

export async function searchMovies(query) {
  try {
    query = objectToQueryString(query);
    const response = await axios.get(`${API_BASE_URL}/user-movies?${query}`);
    const movies = response.data.data?.titles || [];
    return movieFormater(movies);
  } catch (error) {
    console.error('Search failed:', error);
    throw new Error('Search failed');
  }
}

export const useSearchSuggestions = () => {
  const suggestions = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  const fetchSuggestions = async (query) => {
    if (!query.trim()) {
      suggestions.value = []
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const response = await axios.get(`${API_BASE_URL}/search/suggestions`, {
        params: {
          q: query,
          limit: 8
        }
      })

      suggestions.value = response.data.suggestions
    } catch (err) {
      error.value = err.response?.data?.message || err.message || 'Failed to fetch suggestions'
      console.error('Error fetching suggestions:', err)
      // Fallback to local mock data if API fails
      suggestions.value = generateSearchSuggestions(query)
    } finally {
      isLoading.value = false
    }
  }

  // Debounce the API calls
  const debouncedFetch = debounce(fetchSuggestions, 300)

  return {
    suggestions,
    isLoading,
    error,
    fetchSuggestions: debouncedFetch
  }
}

// Debounce utility function
const debounce = (func, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(null, args), delay)
  }
}

export async function fetchCollections() {
  try {
    const response = await axios.get(`${API_BASE_URL}/collections`);
    return response.data.data || [];
  } catch (error) {
    console.error('Failed to fetch collections:', error);
    throw new Error('Failed to fetch collections');
  }
}

export async function createCollection(name) {
  try {
    const response = await axios.post(`${API_BASE_URL}/collections`, { name });
    return response.data.data;
  } catch (error) {
    console.error('Failed to create collection:', error);
    throw new Error('Failed to create collection');
  }
}

export async function addMovieToCollection(movieId, collectionId, movie) {
  try {
    if(movie && !movieId) {
      const newMovie = await addUserMovie(movie)
      movieId = newMovie.id
    }
    const response = await axios.post(`${API_BASE_URL}/collections/${collectionId}/add-movie`, { movie_id: movieId });
    return response.data.data;
  } catch (error) {
    console.error('Failed to add movie to collection:', error);
    throw new Error('Failed to add movie to collection');
  }
}

export async function removeMovieFromCollection(movieId, collectionId) {
  try {
    const response = await axios.post(`${API_BASE_URL}/collections/${collectionId}/remove-movie`, { movie_id: movieId });
    return response.data.data;
  } catch (error) {
    console.error('Failed to remove movie from collection:', error);
    throw new Error('Failed to remove movie from collection');
  }
}

export async function addUserMovie(movie) {
  try {
    const response = await axios.post(`${API_BASE_URL}/user-movies`, movie);
    return response.data.data;
  } catch (error) {
    console.error('Failed to add user movie:', error);
    throw new Error('Failed to add user movie');
  }
}