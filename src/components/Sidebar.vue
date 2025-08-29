<template>
  <aside class="fixed top-0 left-0 h-full w-64 bg-card border-r border-border p-4 space-y-6 hidden lg:block">
    <div>
      <h2 class="font-bold mb-3">Browse</h2>
      <nav class="space-y-2">
        <Button v-for="tab in tabs" :key="tab.id" variant="ghost" class="w-full justify-start"
          :class="{ 'bg-primary/10 text-primary': viewMode === tab.id }" @click="$emit('select-view', tab.id)">
          <component :is="tab.icon" class="h-4 w-4 mr-2" />
          {{ tab.label }}
        </Button>
      </nav>
    </div>

    <div>
      <div class="flex justify-between items-center mb-3">
        <h2 class="font-bold">Collections</h2>
        <Button size="sm" variant="ghost" @click="createNewCollection = !createNewCollection">
          <Plus class="h-4 w-4" />
        </Button>
      </div>
      <div className="space-y-2 animate-in slide-in-from-top-2 duration-200" v-if="createNewCollection">
        <Input placeholder="Collection name" v-model="newCollectionName"
          class="h-8 text-sm bg-sidebar-accent/50 border-sidebar-border focus:bg-background transition-colors duration-200 rounded-md px-2 w-full"
          autoFocus />
        <div className="flex gap-2 items-center">
          <Button size="sm"  className="flex-1 h-8 bg-slate-900 hover:bg-slate-800 text-sm" @click="createCollection"> 
            Create
          </Button>
          <Button size="sm" variant="outline" className="h-8 text-sm flex-1 bg-slate-900 hover:bg-slate-800" @click="createNewCollection = false"> 
            Cancel
          </Button>
        </div>
      </div>
      <nav class="space-y-2">
        <Button v-for="col in collections" :key="col.id" variant="ghost" class="w-full justify-start"
          :class="{ 'bg-primary/10 text-primary': activeCollection === col.id }"
          @click="$emit('select-view', 'collection', col.id)">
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
import { Input } from '@/components/ui/input'
import { Compass, Folder, Plus } from 'lucide-vue-next'
import {ref } from 'vue'
defineProps({
  collections: Array,
  viewMode: String,
  activeCollection: String
})
const emits = defineEmits([,'select-view', 'create-collection'])
const newCollectionName = ref("")
const createNewCollection= ref(false)

const createCollection = () => {
  if (newCollectionName.value.trim() === "") return;
  // Emit event to parent to create collection
  emits('create-collection', newCollectionName.value.trim());
  newCollectionName.value = "";
  createNewCollection.value = false;
}

const tabs = [
  { id: 'discover', label: 'Discover', icon: Compass }
]
</script>
