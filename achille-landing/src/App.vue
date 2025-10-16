<template>
  <div class="bg-light-gray dark:bg-dark-charcoal">
    <HeaderSection />
    <main>
      <HeroSection />
      <ChallengeSection />
      <AboutSection />
      <CTA />
    </main>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">

import HeroSection from './components/HeroSection.vue'
import ChallengeSection from './components/ChallengeSection.vue'
import AboutSection from './components/AboutSection.vue'
import CTA from './components/CTA.vue'
import FooterSection from './components/FooterSection.vue'
import HeaderSection from './components/HeaderSection.vue'
</script>
