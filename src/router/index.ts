import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      // Usa el alias @/ (la convención estándar para la raíz 'src/')
      component: () => import('@/views/HomeView.vue') 
    },
    {
      path: '/privacidad',
      name: 'privacy',
      component: () => import('@/views/PrivacyPolicy.vue')
    },
    {
      path: '/terminos-y-condiciones',
      name: 'terms',
      component: () => import('@/views/TermsAndConditions.vue')
    }
  ]
})

export default router