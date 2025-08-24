<!-- components/StarRating.vue -->
<template>
  <div class="flex items-center gap-1">
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      :disabled="readonly"
      class="transition-transform duration-150"
      :class="[
        readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
      ]"
      @mouseenter="!readonly && (hoverRating = star)"
      @mouseleave="!readonly && (hoverRating = 0)"
      @click="!readonly && $emit('rating-change', star)"
    >
      <Star
        :class="[
          starSize,
          'transition-colors duration-150',
          star <= (hoverRating || rating || 0)
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-muted-foreground'
        ]"
      />
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Star } from 'lucide-vue-next' // Vue version of lucide-react

const props = defineProps({
  rating: { type: Number, default: null },
  readonly: { type: Boolean, default: false },
  size: { type: String, default: 'default' }
})

defineEmits(['rating-change'])

const hoverRating = ref(0)
const starSize = computed(() => (props.size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'))
</script>
