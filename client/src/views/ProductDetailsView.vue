<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import APIService from '../services/APIService';
import MainHeader from '../components/MainHeader.vue';
import MainFooter from '../components/MainFooter.vue';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const product = ref(null);
const loading = ref(true);
const error = ref(null);
const authStore = useAuthStore();

onMounted(async () => {
  const productId = route.params.id; 
  
  try {
    const response = await APIService.getProductById(productId);
    product.value = response.data;
  } catch (err) {
    console.error(err);
    error.value = "Produsul nu a putut fi găsit sau a apărut o eroare.";
  } finally {
    loading.value = false;
  }
});

const goBack = () => {
  router.push('/');
};
</script>

<template>
  <div class="flex flex-col min-h-screen bg-base-200">
    <MainHeader />

    <main class="flex-grow container mx-auto p-4 md:p-10">
      
      <button @click="goBack" class="btn btn-ghost gap-2 mb-6 hover:bg-base-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Înapoi la produse
      </button>

      <div v-if="loading" class="flex justify-center h-64 items-center">
        <span class="loading loading-spinner loading-lg text-primary"></span>
      </div>

      <div v-else-if="error" class="alert alert-error shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>{{ error }}</span>
      </div>

      <div v-else-if="product" class="card lg:card-side bg-base-100 shadow-xl overflow-hidden min-h-[500px]">
        
        <figure class="lg:w-1/2 relative bg-gray-50">
          <img 
            :src="product.imageUrl" 
            :alt="product.name" 
            class="w-full h-full object-cover object-center max-h-[600px] min-h-[400px]"
          />
          <div v-if="product.stock?.quantity > 0 && product.stock?.quantity < 5" class="absolute top-4 right-4 badge badge-error text-white p-3 shadow-md">
            Stoc Limitat!
          </div>
        </figure>

        <div class="card-body lg:w-1/2 p-8 lg:p-12">
          
          <div class="flex flex-wrap gap-2 mb-2">
            <div class="badge badge-secondary badge-outline uppercase text-xs font-bold tracking-wide">
              {{ product.category?.name || product.category || 'Parfum' }}
            </div>
            <div v-if="product.brand" class="badge badge-ghost uppercase text-xs tracking-wide">
              {{ product.brand }}
            </div>
          </div>

          <h1 class="card-title text-4xl font-serif mb-4 leading-tight">{{ product.name }}</h1>

          <p class="text-gray-600 leading-relaxed mb-6 text-lg">
            {{ product.description }}
          </p>

          <div class="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 pb-6 border-b border-base-200">
            <span class="text-4xl font-bold text-primary">{{ product.price }} RON</span>
            <div v-if="authStore.isAdmin">
            <div v-if="product.stock?.quantity > 0" class="flex flex-col">
              <div class="badge badge-success gap-2 p-3 text-white">
                ✅ În Stoc ({{ product.stock.quantity }} buc.)
              </div>
              <span v-if="product.stock?.warehouse" class="text-xs text-gray-400 mt-1 ml-1">
                Livrare din: {{ product.stock.warehouse }}
              </span>
            </div>
            
            <div v-else class="badge badge-error gap-2 p-3 text-white">
              ⛔ Stoc Epuizat
            </div>
            </div>
          </div>

          <div class="mb-8" v-if="product.category.features && product.category.features.length > 0">
            <h3 class="font-bold mb-3 text-sm uppercase text-gray-400 tracking-wider">Caracteristici:</h3>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="(feature, index) in product.category.features" 
                :key="index" 
                class="badge badge-lg badge-primary badge-outline gap-1 pl-3 pr-3"
              >
                ✨ {{ feature }}
              </span>
            </div>
          </div>

          <div class="card-actions justify-end mt-auto pt-4">
            <button class="btn btn-outline btn-lg normal-case font-normal">Adaugă la Favorite</button>
            <button 
              class="btn btn-primary btn-lg text-white px-10 shadow-lg hover:shadow-primary/50"
              :disabled="!product.stock?.quantity"
            >
              Adaugă în Coș
            </button>
          </div>

        </div>
      </div>
    </main>

    <MainFooter />
  </div>
</template>