<template>
  <Card class="overflow-hidden group">
    <CardContent class="p-0">
      <div class="relative">
        <img
          :src="movie.posterUrl"
          :alt="movie.title"
          class="w-full h-80 object-cover"
          loading="lazy"
        />
        <button
          class="absolute top-2 right-2 bg-background/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
          @click="$emit('open', movie)"
        >
          <Info class="h-5 w-5" />
        </button>
      </div>
      <div class="p-4 space-y-3">
        <h3 class="font-semibold text-lg line-clamp-1">{{ movie.title }}</h3>
        <p class="text-sm text-muted-foreground line-clamp-2">
          {{ movie.description }}
        </p>
        <div class="flex gap-2">
          <span class="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
            {{ movie.genre }}
          </span>
          <span class="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary">
            {{ movie.releaseYear }}
          </span>
        </div>
        <div class="flex justify-between items-center">
          <StarRating
            :rating="movie.rating"
            :readonly="false"
            @rating-change="$emit('rate', movie.id, $event)"
          />
          <span class="text-sm text-muted-foreground">
            {{ movie.rating ? movie.rating + '/5' : 'Not rated' }}
          </span>
        </div>
        <div class="flex gap-2">
          <Button
            size="sm"
            class="flex-1"
            @click="$emit('toggle-watched', movie.id, !movie.watched)"
          >
            <Eye v-if="movie.watched" class="h-4 w-4 mr-1" />
            <EyeOff v-else class="h-4 w-4 mr-1" />
            {{ movie.watched ? 'Watched' : 'Mark Watched' }}
          </Button>
          <Button size="sm" variant="outline" @click="$emit('open', movie)">
            <Plus class="h-4 w-4" />
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup>
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import StarRating from './StarRating.vue'
import { Eye, EyeOff, Info, Plus } from 'lucide-vue-next'

defineProps({
  movie: { type: Object, required: true }
})
defineEmits(['toggle-watched', 'rate', 'open'])
</script>
