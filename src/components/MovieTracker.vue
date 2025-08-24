<template>
  <div class="min-h-screen bg-background">
    <Sidebar
      :collections="collections"
      :view-mode="viewMode"
      :active-collection="activeCollection"
      @select-view="handleSelectView"
      @create-collection="createNewCollection"
    />

    <div class="lg:ml-64 min-h-screen p-4 sm:p-6">
      <SearchBar
        v-if="viewMode === 'discover'"
        v-model="searchQuery"
        :suggestions="searchSuggestions"
        @select="handleSuggestionClick"
      />

      <MovieCardSkeleton v-if="isLoading" v-for="i in 8" :key="i" />

      <MovieCard
        v-else
        v-for="(movie, i) in currentMovies"
        :key="movie.id"
        :movie="movie"
        @toggle-watched="handleWatchedToggle"
        @rate="handleRatingChange"
        @open="selectedMovie = movie"
      />

      <MovieDetailModal
        v-if="selectedMovie"
        :movie="selectedMovie"
        :collections="collections"
        @close="selectedMovie = null"
        @rate="handleRatingChange"
        @toggle-watched="handleWatchedToggle"
        @add-to-collection="addToCollection"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import SearchBar from './Searchbar.vue'
import MovieCard from './MovieCard.vue'
import MovieCardSkeleton from './MovieCardSkeleton.vue'
import MovieDetailModal from './MovieDetailModal.vue'
import { mockMovies, initialCollections, generateSearchSuggestions } from '@/data.js'
import Sidebar from './Sidebar.vue'

const searchQuery = ref('')
const selectedMovie = ref(null)
const viewMode = ref('discover')
const activeCollection = ref(null)
const isLoading = ref(false)
const movies = ref(mockMovies)
const collections = ref(initialCollections)
const searchSuggestions = ref([])

watch(searchQuery, (q) => {
  searchSuggestions.value = generateSearchSuggestions(q)
})

const currentMovies = computed(() => {
  if (viewMode.value === 'collection' && activeCollection.value) {
    return movies.value.filter((m) => m.collections.includes(activeCollection.value))
  }
  return movies.value
})

function handleSuggestionClick(s) {
  searchQuery.value = s.text
}
function handleWatchedToggle(movieId, watched) { /* ... */ }
function handleRatingChange(movieId, rating) { /* ... */ }
function createNewCollection(name) { /* ... */ }
</script>
