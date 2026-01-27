<script setup>
import { useAuthStore } from '@/stores/auth'

const userAuthStore = useAuthStore()
defineProps({
  product: {
    type: Object,
    required: true,
  },
})
defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 group">
    <figure class="px-4 pt-4 relative cursor-pointer">
      <router-link :to="{ name: 'product-details', params: { id: product.id } }" class="w-full">
        <img
          :src="product.imageUrl"
          :alt="product.name"
          class="rounded-xl h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </router-link>

      <div
        v-if="product.stock && product.stock.quantity < 10"
        class="badge badge-error absolute top-6 right-6"
      >
        Stoc Limitat!
      </div>
    </figure>

    <div class="card-body items-center text-center">
      <div class="badge badge-secondary badge-outline text-xs uppercase">
        {{ product.category?.name || 'Parfum' }}
      </div>

      <router-link
        :to="{ name: 'product-details', params: { id: product.id } }"
        class="hover:text-primary transition-colors"
      >
        <h2 class="card-title text-xl font-serif mt-2">{{ product.name }}</h2>
      </router-link>

      <p class="text-sm text-gray-500 line-clamp-2">{{ product.description }}</p>

      <div class="text-2xl font-bold text-primary my-2">{{ product.price }} RON</div>

      <div class="card-actions grid grid-cols-2 gap-2 w-full mt-4">
        <router-link
          :to="{ name: 'product-details', params: { id: product.id } }"
          class="btn btn-outline btn-sm"
        >
          Detalii
        </router-link>

        <button class="btn btn-primary btn-sm">În coș</button>
      </div>

      <div class="text-xs text-gray-400 mt-2">Livrare din: {{ product.stock?.warehouse }}</div>
      <div
        v-if="userAuthStore.isAdmin"
        class="flex gap-2 mt-4 w-full justify-center pt-2 border-t border-base-200"
      >
        <button @click="$emit('edit', product)" class="btn btn-warning btn-sm">Editează</button>

        <button @click="$emit('delete', product.id)" class="btn btn-error btn-sm">Șterge</button>
      </div>
    </div>
  </div>
</template>
