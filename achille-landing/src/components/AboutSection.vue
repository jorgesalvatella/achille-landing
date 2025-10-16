<template>
  <section class="pb-20 md:pb-32 bg-gradient-to-b from-gray-50 to-white dark:from-black dark:to-black relative overflow-hidden">
    <!-- Decorative background -->
    <div class="absolute inset-0 opacity-30">
      <div class="absolute top-10 left-20 w-2 h-2 bg-chile-red rounded-full animate-pulse"></div>
      <div class="absolute top-40 right-40 w-3 h-3 bg-fresh-green rounded-full animate-pulse" style="animation-delay: 0.5s"></div>
      <div class="absolute bottom-20 left-1/3 w-2 h-2 bg-orange-400 rounded-full animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute bottom-40 right-20 w-3 h-3 bg-chile-red rounded-full animate-pulse" style="animation-delay: 1.5s"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-20 fade-in-up">
          <h2 class="text-5xl md:text-6xl font-black text-dark-charcoal dark:text-light-gray mb-6">
            Así de <span class="bg-gradient-to-r from-chile-red to-orange-600 bg-clip-text text-transparent">Fácil</span>
          </h2>
          <div class="w-32 h-1.5 bg-gradient-to-r from-chile-red via-orange-500 to-yellow-500 mx-auto mb-6 rounded-full"></div>
        </div>

        <div class="relative">
          <!-- Connecting line for desktop -->
          <div class="hidden md:block absolute top-1/2 left-0 w-full h-0.5 transform -translate-y-1/2">
            <div class="w-full h-full bg-gradient-to-r from-chile-red via-fresh-green to-orange-500 opacity-30 rounded-full"></div>
          </div>

          <div class="relative flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
            <!-- Step 1 -->
            <div class="text-center flex-1 fade-in-up" style="animation-delay: 0.1s">
              <div class="relative inline-block mb-6">
                <div class="w-24 h-24 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center border-4 border-chile-red/50">
                  <svg class="w-12 h-12 text-chile-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
              </div>
              <h3 class="text-2xl font-bold text-dark-charcoal dark:text-light-gray mb-3">1. Haz tu Pedido</h3>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed px-4">
                Contáctanos por WhatsApp o llámanos. Dinos qué se te antoja y dónde te encuentras.
              </p>
            </div>

            <!-- Step 2 -->
            <div class="text-center flex-1 fade-in-up" style="animation-delay: 0.3s">
              <div class="relative inline-block mb-6">
                <div class="w-24 h-24 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center border-4 border-fresh-green/50">
                  <svg class="w-12 h-12 text-fresh-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm4-10V5m0 4V7m0 4V9"></path></svg>
                </div>
              </div>
              <h3 class="text-2xl font-bold text-dark-charcoal dark:text-light-gray mb-3">2. Preparamos tu Comida</h3>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed px-4">
                Cocinamos tus albóndigas al momento con los ingredientes más frescos y nuestra sazón especial.
              </p>
            </div>

            <!-- Step 3 -->
            <div class="text-center flex-1 fade-in-up" style="animation-delay: 0.5s">
              <div class="relative inline-block mb-6">
                <div class="w-24 h-24 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center border-4 border-orange-500/50">
                  <svg class="w-12 h-12 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                </div>
              </div>
              <h3 class="text-2xl font-bold text-dark-charcoal dark:text-light-gray mb-3">3. Paga y Disfruta</h3>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed px-4">
                Recibe tu pedido en casa. Paga con transferencia, efectivo o tarjeta al recibir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
