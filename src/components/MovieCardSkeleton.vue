<!-- components/MovieCardSkeleton.vue -->
<template>
  <Card class="overflow-hidden">
    <CardContent class="p-0">
      <Skeleton class="w-full h-80" />
      <div class="p-4 space-y-3">
        <Skeleton class="h-6 w-3/4" />
        <Skeleton class="h-4 w-1/2" />
        <div class="flex gap-2">
          <Skeleton class="h-5 w-16" />
          <Skeleton class="h-5 w-20" />
        </div>
        <div class="flex justify-between">
          <Skeleton class="h-4 w-24" />
          <Skeleton class="h-4 w-12" />
        </div>
        <div class="flex gap-2">
          <Skeleton class="h-8 flex-1" />
          <Skeleton class="h-8 w-8" />
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup>
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
</script>
