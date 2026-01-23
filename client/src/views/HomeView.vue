<script setup>
import { ref, onMounted } from 'vue';
import APIService from '../services/APIService'; 
import MainHeader from '../components/MainHeader.vue';
import MainFooter from '../components/MainFooter.vue';
import ProductCard from '../components/ProductCard.vue';

const products = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await APIService.getProducts();
    products.value = response.data;
  } catch (err) {
    console.error(err);
    error.value = "Nu s-au putut încărca produsele.";
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="flex flex-col min-h-screen bg-base-200">
    <MainHeader />

    <main class="flex-grow container mx-auto p-4 md:p-8">
      
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold font-serif mb-2">Colecția Exclusivă</h1>
        <p class="text-gray-500">Descoperă esențele care te definesc</p>
      </div>

      <div v-if="loading" class="flex justify-center my-20">
        <span class="loading loading-dots loading-lg text-primary"></span>
      </div>

      <div v-else-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <ProductCard 
          v-for="product in products" 
          :key="product.id" 
          :product="product" 
        />
      </div>
    </main>

    <MainFooter />
  </div>
</template>