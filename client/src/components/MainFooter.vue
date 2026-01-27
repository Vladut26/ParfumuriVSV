<template>
  <footer class="footer footer-center p-10 bg-neutral text-neutral-content mt-auto md:footer md:text-left">
    
    <nav class="flex flex-col gap-2">
      <header class="footer-title opacity-100 text-white uppercase tracking-wider">Descoperă</header> 
      <router-link to="/" class="link link-hover">Toate Parfumurile</router-link>
      <a class="link link-hover">Colecții Noi</a>
      <a class="link link-hover">Promoții</a>
    </nav> 
    
    <nav class="flex flex-col gap-2">
      <header class="footer-title opacity-100 text-white uppercase tracking-wider">Companie</header> 
      <router-link to="/about" class="link link-hover">Despre noi</router-link>
      <router-link to="/contact" class="link link-hover">Contact</router-link>
    </nav>

  </footer>

  <footer class="footer px-10 py-4 border-t bg-neutral text-neutral-content border-neutral-content/20 flex justify-center md:justify-between">
    <aside class="items-center grid-flow-col">
      <p class="text-center md:text-left">
        Copyright © 2026 - Toate drepturile rezervate de <strong class="text-white">Parfumuri VsV</strong>
      </p>
    </aside> 
  </footer>
</template>