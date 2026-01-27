<script setup>
defineEmits(['open-create']);
</script>

<template>
  <div class="bg-base-200 border-b border-base-300 py-3 px-4 md:px-8">
    <div class="container mx-auto flex flex-wrap justify-between items-center gap-3">
      
      <div class="flex items-center gap-2 flex-1 md:flex-none">
        
        <span class="badge badge-primary badge-outline font-bold hidden md:inline-flex whitespace-nowrap">
          Mod Administrator
        </span>
        
        <router-link to="/users" class="btn btn-sm btn-ghost gap-2 flex-1 md:flex-none justify-start md:justify-center border border-gray-300 md:border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          <span class="truncate">Gestionează Useri</span>
        </router-link>
      </div>

      <div class="flex-1 md:flex-none flex justify-end">
        <button 
          @click="$emit('open-create')" 
          class="btn btn-sm btn-primary text-white gap-2 w-full md:w-auto shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
          Adaugă Produs
        </button>
      </div>

    </div>
  </div>
</template>