<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div class="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 group">
    <figure class="px-4 pt-4 relative">
      <img 
        :src="product.imageUrl" 
        alt="Parfum" 
        class="rounded-xl h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500" 
      />
      <div v-if="product.stock && product.stock.quantity < 10" class="badge badge-error absolute top-6 right-6">
        Stoc Limitat!
      </div>
    </figure>

    <div class="card-body items-center text-center">
      <div class="badge badge-secondary badge-outline text-xs uppercase">
        {{ product.category?.name || 'Parfum' }}
      </div>

      <h2 class="card-title text-xl font-serif mt-2">{{ product.name }}</h2>
      
      <p class="text-sm text-gray-500 line-clamp-2">{{ product.description }}</p>

      <div class="text-2xl font-bold text-primary my-2">
        {{ product.price }} RON
      </div>

      <div class="card-actions w-full mt-2">
        <button class="btn btn-primary w-full">Adaugă în coș</button>
      </div>
      
      <div class="text-xs text-gray-400 mt-2">
        Livrare din: {{ product.stock?.warehouse }}
      </div>
    </div>
  </div>
</template>