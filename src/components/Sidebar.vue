<template>
  <aside
    class="fixed top-0 left-0 h-full w-64 bg-card border-r border-border p-4 space-y-6 hidden lg:block"
  >
    <div>
      <h2 class="font-bold mb-3">Browse</h2>
      <nav class="space-y-2">
        <Button
          v-for="tab in tabs"
          :key="tab.id"
          variant="ghost"
          class="w-full justify-start"
          :class="{ 'bg-primary/10 text-primary': viewMode === tab.id }"
          @click="$emit('select-view', tab.id)"
        >
          <component :is="tab.icon" class="h-4 w-4 mr-2" />
          {{ tab.label }}
        </Button>
      </nav>
    </div>

    <div>
      <div class="flex justify-between items-center mb-3">
        <h2 class="font-bold">Collections</h2>
        <Button size="sm" variant="ghost" @click="$emit('create-collection', 'New Collection')">
          <Plus class="h-4 w-4" />
        </Button>
      </div>
      <nav class="space-y-2">
        <Button
          v-for="col in collections"
          :key="col.id"
          variant="ghost"
          class="w-full justify-start"
          :class="{ 'bg-primary/10 text-primary': activeCollection === col.id }"
          @click="$emit('select-view', 'collection', col.id)"
        >
          <Folder class="h-4 w-4 mr-2" />
          {{ col.name }}
          <span class="ml-auto text-xs text-muted-foreground">{{ col.movieCount }}</span>
        </Button>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { Button } from '@/components/ui/button'
import { Compass, Folder, Plus } from 'lucide-vue-next'

defineProps({
  collections: Array,
  viewMode: String,
  activeCollection: String
})
defineEmits(['select-view', 'create-collection'])

const tabs = [
  { id: 'discover', label: 'Discover', icon: Compass }
]
</script>
