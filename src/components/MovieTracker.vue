<template>
  <div class="min-h-screen bg-background">
    <Sidebar :collections="collections" :view-mode="viewMode" :active-collection="activeCollection" />
    <!-- @select-view="handleSelectView" @create-collection="createNewCollection" -->
    <div class="lg:ml-64 min-h-screen p-4 sm:p-6">
      <SearchBar v-if="viewMode === 'discover'" v-model="searchQuery" :suggestions="searchSuggestions"
        @filterSearch="handleSearchWithFIlter" />
      <!-- @select="handleSuggestionClick" -->
      <MovieCardSkeleton v-if="isLoading" v-for="i in 8" :key="i" />
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

        <MovieCard v-for="(movie, i) in currentMovies" :key="movie.id" :movie="movie" @open="selectedMovie = movie" />
        <!-- @toggle-watched="handleWatchedToggle" @rate="handleRatingChange"  -->
      </div>


      <MovieDetailModal v-if="selectedMovie" :movie="selectedMovie" :collections="collections"
        @close="selectedMovie = null" />
      <!-- @rate="handleRatingChange" @toggle-watched="handleWatchedToggle"
        @add-to-collection="addToCollection" -->
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import SearchBar from './Searchbar.vue'
import MovieCard from './MovieCard.vue'
import MovieCardSkeleton from './MovieCardSkeleton.vue'
import MovieDetailModal from './MovieDetailModal.vue'
import { mockMovies, initialCollections, generateSearchSuggestions } from '@/data.js'
import Sidebar from './Sidebar.vue'
import { fetchMovies, useSearchSuggestions, searchMovies } from '@/api'

const searchQuery = ref('')
const selectedMovie = ref(null)
const viewMode = ref('discover')
const activeCollection = ref(null)
const isLoading = ref(false)
const movies = ref(mockMovies)
const collections = ref(initialCollections)
const searchSuggestions = ref([])

const { suggestions, error, fetchSuggestions } = useSearchSuggestions();
watch(searchQuery, (q) => {
  fetchSuggestions(q)
  searchSuggestions.value = suggestions.value
})

const currentMovies = computed(() => {
  if (viewMode.value === 'collection' && activeCollection.value) {
    return movies.value.filter((m) => m.collections.includes(activeCollection.value))
  }
  return movies.value
})

onMounted(async () => {
  let data = await fetchMovies()
  movies.value = data
})

async function handleSearchWithFIlter(filters) {
  let data = await searchMovies(filters)
  movies.value = data
  searchSuggestions.value = []
}

function handleSuggestionClick(s) {
  searchQuery.value = s.text
}
// function handleWatchedToggle(movieId, watched) { /* ... */ }
// function handleRatingChange(movieId, rating) { /* ... */ }
// function createNewCollection(name) { /* ... */ }
</script>
