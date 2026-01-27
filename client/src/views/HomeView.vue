<script setup>
import { ref, computed, onMounted, watch } from 'vue'; 
import { useAuthStore } from '../stores/auth';
import { useProductStore } from '../stores/products';
import MainHeader from '../components/MainHeader.vue';
import MainFooter from '../components/MainFooter.vue';
import ProductCard from '../components/ProductCard.vue';
import AdminSubHeader from '../components/AdminSubHeader.vue';
import ProductModal from '../components/ProductModal.vue';
import { useToastStore } from '@/stores/toast';

const authStore = useAuthStore();
const productStore = useProductStore(); 
const toastStore = useToastStore();
const isModalOpen = ref(false);
const selectedProduct = ref(null);

const itemsPerPage = 12; 
const visibleCount = ref(itemsPerPage);

watch(() => productStore.searchQuery, () => {
  visibleCount.value = itemsPerPage;
});

const displayedProducts = computed(() => {
  return productStore.filteredProducts.slice(0, visibleCount.value);
});

const hasMoreProducts = computed(() => {
  return visibleCount.value < productStore.filteredProducts.length;
});

const loadMore = () => {
  visibleCount.value += itemsPerPage;
};

const openCreateModal = () => {
  selectedProduct.value = null;
  isModalOpen.value = true;
};

const openEditModal = (product) => {
  selectedProduct.value = product;
  isModalOpen.value = true;
};

const handleSaveProduct = async (productData) => {
  try {
    if (selectedProduct.value) {
      await productStore.updateProduct(selectedProduct.value.id, productData);
      toastStore.addToast("Produsul a fost actualizat!", "success");
    } else {
      await productStore.createProduct(productData);
      toastStore.addToast("Produs creat cu succes!", "success");
    }
    isModalOpen.value = false;
  } catch (err) {
    console.error(err);
    toastStore.addToast("Eroare la salvare.", "error");
  }
};

const handleDeleteProduct = async (id) => {
  if (!confirm("Sigur vrei să ștergi acest produs?")) return;
  
  try {
    await productStore.deleteProduct(id);
    toastStore.addToast("Produs șters.", "warning");
  } catch (err) {
    toastStore.addToast("Nu s-a putut șterge."+ err.message, "error");
  }
};

onMounted(() => {
  productStore.fetchProducts();
});
</script>

<template>
  <div class="flex flex-col min-h-screen bg-base-200">
    <MainHeader />

    <AdminSubHeader 
      v-if="authStore.isAdmin" 
      @open-create="openCreateModal"
    />

    <main class="flex-grow container mx-auto p-4 md:p-8">
      
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold font-serif mb-2">Colecția Exclusivă</h1>
        <p class="text-gray-500">Descoperă esențele care te definesc</p>
      </div>

      <div v-if="productStore.loading" class="flex justify-center my-20">
        <span class="loading loading-dots loading-lg text-primary"></span>
      </div>

      <div v-else-if="productStore.error" class="alert alert-error">
        {{ productStore.error }}
      </div>

      <div v-else>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <ProductCard 
            v-for="product in displayedProducts" 
            :key="product.id" 
            :product="product"
            @edit="openEditModal" 
            @delete="handleDeleteProduct"
          />
        </div>

        <div v-if="hasMoreProducts" class="flex justify-center mt-12">
          <button @click="loadMore" class="btn btn-outline btn-primary px-8 btn-lg">
            Încarcă următoarele produse
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
        </div>

        <div 
            v-if="productStore.filteredProducts.length === 0 && productStore.products.length > 0" 
            class="text-center py-12"
        >
            <div class="text-6xl mb-4">🔍</div>
            <h3 class="text-xl font-bold text-gray-700">Nu am găsit rezultate</h3>
            <p class="text-gray-500">
                Nu există produse care să conțină "{{ productStore.searchQuery }}"
            </p>
            <button 
                @click="productStore.searchQuery = ''" 
                class="btn btn-link text-primary mt-2"
            >
                Șterge filtrele
            </button>
        </div>

      </div>

    </main>

    <MainFooter />

    <ProductModal 
      :isOpen="isModalOpen" 
      :productToEdit="selectedProduct"
      @close="isModalOpen = false"
      @save="handleSaveProduct"
    />
  </div>
</template>