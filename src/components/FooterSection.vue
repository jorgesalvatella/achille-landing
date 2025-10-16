<template>
  <footer class="bg-dark-charcoal text-light-gray p-8">
    <div class="mt-8 pt-4 border-t border-gray-700">
      <div class="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-sm">
        
        <router-link 
          to="/privacidad" 
          class="hover:text-red-500 transition duration-300"
        >
          Política de Privacidad
        </router-link>

        <router-link 
          to="/terminos-y-condiciones" 
          class="hover:text-red-500 transition duration-300"
        >
          Términos y Condiciones
        </router-link>

        <span class="text-gray-500 mt-2 md:mt-0">
          &copy; {{ new Date().getFullYear() }} Al Chile MeatBalls
        </span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// No necesitas importar router-link si Vue Router está configurado globalmente.
</script>
