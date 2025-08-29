<template>
  <div class="relative mb-6">
    <!-- Search -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center relative">
        <Search class="absolute left-3 h-4 w-4 text-muted-foreground" />
        <input v-model="search" type="text" placeholder="Search movies..."
          class="w-full pl-9 pr-3 py-2 border rounded-lg" />


      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <!-- Year -->
        <div class="flex items-center relative">
          <Calendar class="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Select v-model="filters.startYear">
            <SelectTrigger class="w-full pl-9">
              <SelectValue placeholder="Release Year..." />
            </SelectTrigger>
            <SelectContent>
              <SelectLabel>All Years</SelectLabel>
              <SelectItem v-for="y in years" :key="y" :value="y.toString()">
                {{ y }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Genre -->
        <div class="flex items-center relative">
          <Film class="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Select v-model="filters.genre">
            <SelectTrigger class="w-full pl-9">
              <SelectValue placeholder="Genre..." />
            </SelectTrigger>
            <SelectContent>
              <SelectLabel>All Genres</SelectLabel>
              <SelectItem v-for="g in genres" :key="g" :value="g">
                {{ g }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Type -->
        <div class="flex items-center relative">
          <List class="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Select v-model="filters.type">
            <SelectTrigger class="w-full pl-9">
              <SelectValue placeholder="Type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectLabel>All Types</SelectLabel>
              <SelectItem value="movie">Movie</SelectItem>
              <SelectItem value="tv">TV Show</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Sort Order -->
        <div class="flex items-center relative">
          <ArrowUpDown class="absolute left-3 h-4 w-4 text-muted-foreground" />
          <Select v-model="filters.sortOrder">
            <SelectTrigger class="w-full pl-9">
              <SelectValue placeholder="order..." />
            </SelectTrigger>
            <SelectContent>
              <SelectLabel>Default</SelectLabel>
              <SelectItem value="ASC">Year ↑</SelectItem>
              <SelectItem value="DESC">Year ↓</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button class="w-full bg-slate-500 text-white" @click="searchWithFilter(filters)">Search</Button>

    </div>

    <!-- Suggestions -->
    <div v-if="search && suggestions.length" class="absolute mt-1 w-full bg-card border rounded-lg shadow-lg z-50">
      <button v-for="s in suggestions" :key="s.id" class="w-full text-left px-3 py-2 hover:bg-muted transition"
        @click="$emit('select', s)">
        {{ s.text }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import {
  Search,
  Calendar,
  Film,
  List,
  ArrowUpDown,
} from "lucide-vue-next"


import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'

import SelectLabel from "./ui/select/SelectLabel.vue"

defineProps({
  modelValue: String,
  suggestions: { type: Array, default: () => [] }
})
const emits = defineEmits(['update:modelValue', 'select','filterSearch'])

const search = defineModel({ type: String }) // v-model binding
const filters = ref({
  title: "",
  startYear: "",
  genre: "",
  type: "",
  sortBy: "",
  sortOrder: "",
  order: "",
})

const searchWithFilter = () => {

  filters.value.title = search.value

  emits('filterSearch', filters.value)
}

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 50 }, (_, i) => currentYear - i)
const genres = ["Action", "Comedy", "Drama", "Sci-Fi", "Horror"]
</script>
