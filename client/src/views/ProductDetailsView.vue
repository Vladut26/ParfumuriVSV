<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router'; // Pentru a citi ID-ul din URL
import APIService from '../services/APIService';
import MainHeader from '../components/MainHeader.vue';
import MainFooter from '../components/MainFooter.vue';

const route = useRoute();
const router = useRouter();
const product = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  const productId = route.params.id; 
  
  try {
    const response = await APIService.getProductById(productId);
    product.value = response.data;
  } catch (err) {
    console.error(err);
    error.value = "Produsul nu a putut fi găsit.";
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
      
      <button @click="goBack" class="btn btn-ghost gap-2 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Înapoi la produse
      </button>

      <div v-if="loading" class="flex justify-center h-64 items-center">
        <span class="loading loading-spinner loading-lg text-primary"></span>
      </div>

      <div v-else-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <div v-else-if="product" class="card lg:card-side bg-base-100 shadow-xl overflow-hidden">
        
        <figure class="lg:w-1/2 relative bg-gray-100">
          <img 
            :src="product.imageUrl" 
            :alt="product.name" 
            class="w-full h-full object-cover object-center max-h-[600px]"
          />
        </figure>

        <div class="card-body lg:w-1/2 p-8 lg:p-12">
          
          <div class="text-sm uppercase tracking-wide text-gray-500 font-semibold">
            {{ product.category?.name }} &bull; {{ product.stock?.warehouse || 'Depozit Central' }}
          </div>

          <h1 class="card-title text-4xl font-serif mb-4">{{ product.name }}</h1>

          <p class="text-gray-600 leading-relaxed mb-6">
            {{ product.description }}
          </p>

          <div class="flex items-center gap-4 mb-8">
            <span class="text-3xl font-bold text-primary">{{ product.price }} RON</span>
            <div v-if="product.stock?.quantity > 0" class="badge badge-success badge-outline">
              In Stoc ({{ product.stock.quantity }} buc)
            </div>
            <div v-else class="badge badge-error badge-outline">Stoc Epuizat</div>
          </div>

          <div class="mb-8" v-if="product.category?.features">
            <h3 class="font-bold mb-2">Note Olfactive:</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="(feature, index) in product.category.features" :key="index" class="badge badge-ghost">
                {{ feature }}
              </span>
            </div>
          </div>

          <div class="card-actions justify-end mt-auto pt-6 border-t border-base-200">
            <button class="btn btn-outline">Adaugă la Favorite</button>
            <button class="btn btn-primary px-8">Adaugă în Coș</button>
          </div>
        </div>
      </div>
    </main>

    <MainFooter />
  </div>
</template>