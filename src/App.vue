<template>
  <html lang="en" :class="`${spaceGrotesk.variable} ${dmSans.variable} antialiased dark`">
    <body class="font-sans">
     <MovieTracker />
      
    </body>
  </html>
</template>

<script setup>
import MovieTracker from './components/MovieTracker.vue';

// Font loading would typically be handled differently in Vue
// You might use @fontsource packages or import fonts in CSS
const spaceGrotesk = {
  variable: '--font-space-grotesk'
}

const dmSans = {
  variable: '--font-dm-sans'
}

// Metadata would be handled by Vue Meta or similar in actual implementation
const metadata = {
  title: "MovieTracker - Your Personal Film Collection",
  description: "Track, organize, and discover movies you love",
  generator: "v0.app",
}

// If using Vue Meta (vue-meta-next for Vue 3)
// import { useMeta } from 'vue-meta'
// useMeta({
//   title: metadata.title,
//   meta: [
//     { name: 'description', content: metadata.description },
//     { name: 'generator', content: metadata.generator }
//   ],
//   htmlAttrs: { lang: 'en' }
// })
</script>

<style>
/* Alternatively, import fonts directly in CSS */
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

:root {
  --font-space-grotesk: 'Space Grotesk', sans-serif;
  --font-dm-sans: 'DM Sans', sans-serif;
}
</style>
