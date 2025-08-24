<template>
  <div class="relative mb-6">
    <div class="flex items-center gap-2">
      <Search class="absolute left-3 h-4 w-4 text-muted-foreground" />
      <input
        v-model="search"
        type="text"
        placeholder="Search movies..."
        class="w-full pl-9 pr-3 py-2 border rounded-lg"
      />
    </div>

    <div
      v-if="search && suggestions.length"
      class="absolute mt-1 w-full bg-card border rounded-lg shadow-lg z-50"
    >
      <button
        v-for="s in suggestions"
        :key="s.id"
        class="w-full text-left px-3 py-2 hover:bg-muted transition"
        @click="$emit('select', s)"
      >
        {{ s.text }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { Search } from 'lucide-vue-next'

defineProps({
  modelValue: String,
  suggestions: { type: Array, default: () => [] }
})
defineEmits(['update:modelValue', 'select'])

const search = defineModel() // v-model binding
</script>
