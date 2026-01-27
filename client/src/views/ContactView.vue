<script setup>
import { ref } from 'vue';
import MainHeader from '@/components/MainHeader.vue';
import MainFooter from '@/components/MainFooter.vue';

const form = ref({
  name: '',
  email: '',
  message: ''
});

const sendMessage = () => {
  alert(`Mulțumim, ${form.value.name}! Mesajul a fost trimis.`);
  form.value = { name: '', email: '', message: '' };
};
</script>

<template>
  <MainHeader />
  
  <main class="min-h-screen bg-base-200 py-12 px-4">
    <div class="container mx-auto max-w-5xl">
      
      <div class="text-center mb-10">
        <h1 class="text-4xl font-serif font-bold">Contactează-ne</h1>
        <p class="mt-4 text-gray-600">Ai întrebări? Suntem aici să te ajutăm.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div class="flex flex-col gap-6">
          <div class="card bg-base-100 shadow-md">
            <div class="card-body">
              <h2 class="card-title text-primary">📍 Locație</h2>
              <p>Strada Parfumurilor Nr. 10, București</p>
            </div>
          </div>
          
          <div class="card bg-base-100 shadow-md">
            <div class="card-body">
              <h2 class="card-title text-primary">📞 Telefon</h2>
              <p>+40 700 123 456</p>
              <p class="text-sm text-gray-500">Luni - Vineri: 09:00 - 18:00</p>
            </div>
          </div>

          <div class="card bg-base-100 shadow-md">
            <div class="card-body">
              <h2 class="card-title text-primary">✉️ Email</h2>
              <p>contact@parfumurivsv.ro</p>
            </div>
          </div>
        </div>

        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <h2 class="card-title mb-4">Scrie-ne un mesaj</h2>
            
            <form @submit.prevent="sendMessage" class="space-y-4">
              <div class="form-control">
                <label class="label"><span class="label-text">Nume</span></label>
                <input v-model="form.name" type="text" placeholder="Numele tău" class="input input-bordered w-full" required />
              </div>
              
              <div class="form-control">
                <label class="label"><span class="label-text">Email</span></label>
                <input v-model="form.email" type="email" placeholder="email@exemplu.com" class="input input-bordered w-full" required />
              </div>
              
              <div class="form-control">
                <label class="label pe-6"><span class="label-text">Mesaj</span></label>
                <textarea v-model="form.message" class="textarea textarea-bordered h-32" placeholder="Cum te putem ajuta?" required></textarea>
              </div>

              <div class="form-control mt-4">
                <button type="submit" class="btn btn-primary text-white">Trimite</button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  </main>

  <MainFooter />
</template>