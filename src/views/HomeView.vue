<template>
  <div>
    <HeroSection />
    <ChallengeSection />
    <AboutSection />
    <CTA />
  </div>
</template>

<script setup lang="ts">
// VERIFICA que el alias @/ esté configurado correctamente en tu proyecto.
import HeroSection from '@/components/HeroSection.vue' 
import ChallengeSection from '@/components/ChallengeSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import CTA from '@/components/CTA.vue'
// ...
</script>