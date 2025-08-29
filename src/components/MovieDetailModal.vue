<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="max-w-2xl">
      <DialogHeader>
        <DialogTitle>{{ movie.title }}</DialogTitle>
        <DialogDescription>{{ movie.plot }}</DialogDescription>
      </DialogHeader>

      <div class="grid md:grid-cols-2 gap-6">
        <img :src="movie.poster" class="w-full rounded-lg" />
        <div class="space-y-4">
          <div class="flex gap-2 flex-wrap">
            <span v-for="genre in movie.genres" class="text-sm px-2 py-1 rounded-full bg-primary/10 text-primary"  :key="genre">
              {{ genre }}
            </span>
            <span class="text-sm px-2 py-1 rounded-full bg-secondary text-primary">
              {{ movie.year }}
            </span>
          </div>
          <div>
            <h4 class="font-medium mb-2">Your Rating</h4>
            <StarRating
              :rating="movie.imdbRating"
              @rating-change="$emit('rate', movie.id, $event)"
            />
          </div>
          <Button
            class="w-full"
            @click="$emit('toggle-watched', movie.id, !movie.watched)"
          >
            <Eye v-if="movie.watched" class="h-4 w-4 mr-2" />
            <EyeOff v-else class="h-4 w-4 mr-2" />
            {{ movie.watched ? 'Watched' : 'Mark Watched' }}
          </Button>
          <div>
            <h4 class="font-medium mb-2">Collections</h4>
            <div class="flex flex-wrap gap-2">
              <Button
                v-for="col in collections"
                :key="col.id"
                size="sm"
                variant="outline"
                class="text-xs"
                @click="$emit('add-to-collection', movie.id, col.id)"
              >
                {{ col.name }}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" @click="isOpen = false">Close</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import StarRating from './StarRating.vue'
import { Eye, EyeOff } from 'lucide-vue-next'

defineProps({
  movie: { type: Object, required: true },
  collections: { type: Array, default: () => [] }
})
const emits =defineEmits(['rate', 'toggle-watched', 'add-to-collection', 'close'])

const isOpen = ref(true)
watch(isOpen, (open) => {  
  if (!open) emits('close')
})
</script>
