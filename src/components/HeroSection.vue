<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
    <!-- Animated gradient background -->
    <div class="absolute inset-0 bg-black"></div>

    <!-- Decorative elements -->
    <div class="absolute top-20 left-10 w-72 h-72 bg-chile-red rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
    <div class="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style="animation-delay: 1s"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style="animation-delay: 2s"></div>

    <div class="relative z-10 container mx-auto px-6 text-center">
      <div class="fade-in-up">
        <h1 class="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl">
          <span class="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
            Al Chile
          </span>
          <span class="block text-7xl md:text-9xl mt-2 bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-300 bg-clip-text text-transparent">
            Meatballs
          </span>
        </h1>
        <p class="text-2xl md:text-3xl font-bold mb-4 text-white drop-shadow-xl">
          Mexican creations, <br>picantes y no picantes
        </p>
        <p class="text-xl md:text-xl text-white/80 mb-12 max-w-2xl mx-auto font-caveat">
          Experimenta el sabor auténtico de México con nuestra propuesta contemporánea
        </p>
      </div>

      <div class="mt-12 mb-12 relative float-animation" style="animation-delay: 0.3s">
        <div class="absolute inset-0 bg-gradient-to-r from-chile-red to-orange-500 rounded-3xl blur-2xl opacity-40"></div>
        <img
          src="https://imagenes.nobbora.com/Gemini_Generated_Image_dnit2idnit2idnit%20(3).png"
          alt="Spicy and non-spicy meatballs"
          class="relative mx-auto rounded-3xl w-full md:w-2/3 lg:w-1/2 scale-hover"
        >
      </div>

      <div class="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-up" style="animation-delay: 0.5s">
        <a
          href="#cta"
          class="group relative px-10 py-5 bg-white font-black text-xl rounded-full md:hover:scale-110 transition-all duration-300 shadow-2xl overflow-hidden"
          :class="scrolled ? 'bg-black' : 'bg-white'"
        >
          <span :class="scrolled ? 'text-white' : 'text-chile-red'" class="relative z-10 opacity-100 md:opacity-0 md:group-hover:opacity-0 transition-opacity duration-300">¡Pide Ahora!</span>
          <div class="absolute inset-0 bg-gradient-to-r from-chile-red to-orange-500 transform scale-x-0 md:scale-x-100 transition-transform origin-right duration-300"></div>
          <span class="absolute inset-0 flex items-center justify-center text-white font-black text-xl opacity-0 md:opacity-100 md:group-hover:opacity-100 transition-opacity duration-300">¡Vamos!</span>
        </a>
      </div>


    </div>
  </section>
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