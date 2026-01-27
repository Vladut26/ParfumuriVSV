<script setup>
import MainHeader from '@/components/MainHeader.vue';
import MainFooter from '@/components/MainFooter.vue';
</script>

<template>
  <MainHeader />
  
  <main class="min-h-screen bg-base-100">
    <div class="hero min-h-[50vh] bg-base-200">
      <div class="hero-content flex-col lg:flex-row gap-12">
        
        <div>
          <h1 class="text-5xl font-serif font-bold mb-6">Povestea VsV</h1>
          
          <p class="py-2 text-lg">
            Selecționăm cu grijă cele mai fine ingrediente pentru a crea arome care persistă și inspiră. Suntem o echipă dedicată frumosului, cu misiunea de a aduce luxul accesibil în viața fiecăruia.
          </p>
          <router-link to="/" class="btn btn-primary mt-6 text-white">Vezi Colecția Noastră</router-link>
        </div>
      </div>
    </div>

    <div class="container mx-auto py-16 px-4">
      <h2 class="text-3xl font-bold text-center mb-12">De ce să ne alegi?</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="card bg-base-100 shadow-xl border border-base-200">
          <div class="card-body items-center text-center">
            <div class="text-4xl mb-2">💎</div>
            <h2 class="card-title">Calitate Premium</h2>
            <p>Esențe concentrate care durează întreaga zi.</p>
          </div>
        </div>

        <div class="card bg-base-100 shadow-xl border border-base-200">
          <div class="card-body items-center text-center">
            <div class="text-4xl mb-2">🌿</div>
            <h2 class="card-title">Ingrediente Sigure</h2>
            <p>Testate dermatologic și prietenoase cu pielea.</p>
          </div>
        </div>

        <div class="card bg-base-100 shadow-xl border border-base-200">
          <div class="card-body items-center text-center">
            <div class="text-4xl mb-2">🚚</div>
            <h2 class="card-title">Livrare Rapidă</h2>
            <p>Produsele ajung la tine în 24-48 de ore.</p>
          </div>
        </div>
      </div>
    </div>
  </main>

  <MainFooter />
</template>