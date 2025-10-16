<template>
  <section id="challenge" class="pb-20 md:pb-32 bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-black relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-chile-red/5 rounded-full filter blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-fresh-green/5 rounded-full filter blur-3xl"></div>

    <div class="container mx-auto px-6 relative z-10">
      <div class="text-center mb-16 fade-in-up">
        <h2 class="text-5xl md:text-6xl font-black text-dark-charcoal dark:text-light-gray mb-4">
          ¿Te Atreves o Prefieres?
        </h2>
        <div class="w-24 h-1.5 bg-gradient-to-r from-chile-red to-fresh-green mx-auto mb-6 rounded-full"></div>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Elige tu nivel de picante y déjate seducir por el sabor auténtico
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
        <!-- Picante Card -->
        <div class="group relative bg-black rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-chile-red/30 hover:scale-105 border-2 border-transparent hover:border-chile-red/50 fade-in-up" style="animation-delay: 0.2s">
          <img src="https://imagenes.nobbora.com/Dise%C3%B1o%20sin%20t%C3%ADtulo%20(1).png" alt="Spicy Meatballs" class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110">
          <div class="p-8">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-4xl font-black text-white">Picante Extremo</h3>
              <div class="w-16 h-16 bg-chile-red/20 rounded-2xl flex items-center justify-center">
                <svg class="w-10 h-10 text-chile-red" fill="currentColor" viewBox="0 0 24 24"><path d="M12.82,2.29A2.4,2.4,0,0,0,11.18,2.29C10.59,2.88,10.59,3.84,11.18,4.43L12,5.25l.82-.82c.59-.59.59-1.55,0-2.14M12,7.25a2.24,2.24,0,0,1-2.24,2.24h-1.5A4.74,4.74,0,0,0,13,5V3.5A2.5,2.5,0,0,0,10.5,1,2.5,2.5,0,0,0,8,3.5V5a4.74,4.74,0,0,0,4.74,4.74h-1.5A2.24,2.24,0,0,1,9,7.25a2.24,2.24,0,0,1,2.24-2.24A2.24,2.24,0,0,1,13.5,7.25,2.24,2.24,0,0,1,12,9.49H12A2.24,2.24,0,0,1,9.75,7.25a2.24,2.24,0,0,1,2.25-2.24A2.24,2.24,0,0,1,14.25,7.25,2.24,2.24,0,0,1,12,9.49h0a2.24,2.24,0,0,1-2.24-2.24A2.24,2.24,0,0,1,12,5a2.24,2.24,0,0,1,2.24,2.25,2.24,2.24,0,0,1-2.24,2.24H12a2.24,2.24,0,0,1-2.24-2.24A2.24,2.24,0,0,1,12,5a2.24,2.24,0,0,1,2.24,2.25Z"/><path d="M18,11H6a3,3,0,0,0-3,3v6a3,3,0,0,0,3,3H18a3,3,0,0,0,3-3V14A3,3,0,0,0,18,11Zm-6,8a1,1,0,1,1,1-1A1,1,0,0,1,12,19Zm3-3H9a1,1,0,0,1,0-2h6a1,1,0,0,1,0,2Z"/></svg>
              </div>
            </div>
            <p class="text-gray-300 text-lg mb-6 leading-relaxed">
              Para los valientes que buscan una explosión de sabor y picor. Preparado con chiles frescos y especias secretas.
            </p>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-chile-red mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Chile habanero y serrano</li>
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-chile-red mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Nivel de picor: <span class="font-bold ml-1">Alto 🔥🔥🔥</span></li>
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-chile-red mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Salsa roja artesanal</li>
            </ul>
            <button class="w-full bg-gradient-to-r from-chile-red to-red-700 text-white font-bold py-4 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg">
              ¡Me Atrevo!
            </button>
          </div>
        </div>

        <!-- Suave Card -->
        <div class="group relative bg-black rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-fresh-green/30 hover:scale-105 border-2 border-transparent hover:border-fresh-green/50 fade-in-up" style="animation-delay: 0.4s">
          <img src="https://imagenes.nobbora.com/Dise%C3%B1o%20sin%20t%C3%ADtulo%20(2).png" alt="Mild Meatballs" class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110">
          <div class="p-8">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-4xl font-black text-white">Sabor Suave</h3>
              <div class="w-16 h-16 bg-fresh-green/20 rounded-2xl flex items-center justify-center">
                <svg class="w-10 h-10 text-fresh-green" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M12,20c-4.41,0-8-3.59-8-8s3.59-8,8-8s8,3.59,8,8S16.41,20,12,20z M7,11.5C7,10.67,7.67,10,8.5,10S10,10.67,10,11.5S9.33,13,8.5,13S7,12.33,7,11.5z M14,11.5c0-0.83,0.67-1.5,1.5-1.5s1.5,0.67,1.5,1.5S16.33,13,15.5,13S14,12.33,14,11.5z M12,16c-2.33,0-4.31-1.46-5.11-3.5h10.22C16.31,14.54,14.33,16,12,16z"/></svg>
              </div>
            </div>
            <p class="text-gray-300 text-lg mb-6 leading-relaxed">
              Para los que prefieren disfrutar de la ternura y el sazón sin picante. Sabor tradicional con hierbas frescas.
            </p>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-fresh-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Hierbas aromáticas frescas</li>
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-fresh-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Nivel de picor: <span class="font-bold ml-1">Ninguno ✨</span></li>
              <li class="flex items-center text-gray-300"><svg class="w-6 h-6 text-fresh-green mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Salsa verde tradicional</li>
            </ul>
            <button class="w-full bg-gradient-to-r from-fresh-green to-yellow-600 text-white font-bold py-4 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg">
              ¡Lo Prefiero!
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
