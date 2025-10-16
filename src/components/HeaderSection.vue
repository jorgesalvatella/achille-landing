<template>
  <header class="fixed w-full top-0 z-50 transition-all duration-300" :class="scrolled ? 'bg-gradient-to-r from-yellow-400/80 via-orange-500/80 to-red-600/80 backdrop-blur-lg shadow-xl' : 'bg-transparent'">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
      <div class="flex items-center">
        <img src="https://imagenes.nobbora.com/Dise%C3%B1o%20sin%20t%C3%ADtulo%20(3)%20(2).png" alt="Achille Logo" class="w-10 h-10">
        
      </div>

      <div class="flex items-center space-x-4">
        <button v-if="!scrolled" class="px-7 py-4 bg-chile-red text-white rounded-lg leading-none flex items-center">
          Menu
        </button>
        <div v-else class="relative inline-flex group">
          <div
            class="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-fire-glow"
          ></div>
          <button
            class="relative px-7 py-4 bg-black rounded-lg leading-none flex items-center divide-x divide-gray-600"
          >
            <span class="text-gray-100 group-hover:text-white transition-colors duration-200">Menu</span>
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>