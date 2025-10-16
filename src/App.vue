<template>
  <div class="bg-light-gray dark:bg-dark-charcoal">
    <HeaderSection />

    <main>
      <RouterView /> </main>

    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import FooterSection from './components/FooterSection.vue'
import HeaderSection from './components/HeaderSection.vue'
// Todo bien, solo importas lo que usas directamente.
</script>