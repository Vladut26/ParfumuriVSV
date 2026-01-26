<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import MainHeader from '@/components/MainHeader.vue'; 
import MainFooter from '@/components/MainFooter.vue'; 
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false); 
const error = ref('');

const router = useRouter();

const handleRegister = async () => {
  error.value = '';

  if (password.value !== confirmPassword.value) {
    error.value = "Parolele nu coincid!";
    return;
  }

  if (password.value.length < 6) {
    error.value = "Parola trebuie să aibă minim 6 caractere.";
    return;
  }

  loading.value = true;

  try {
        const payload = { name: name.value, email: email.value, password: password.value };
        await authStore.register(payload);
        alert("Cont creat! Te-am autentificat automat.");
        router.push('/'); 

    } catch (err) {
    console.error(err);
    error.value = err.response?.data?.error || "A apărut o eroare la conectarea cu serverul.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <MainHeader />
  <div class="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
    <div class="card w-full max-w-md bg-base-100 shadow-xl">
      <div class="card-body">
        
        <div class="text-center mb-6">
          <h2 class="text-3xl font-bold font-serif text-base-content">Creează Cont</h2>
          <p class="text-sm text-gray-500 mt-2">Testeaza acum noile parfumuri VsV</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          
          <div class="form-control w-full">
            <label class="label">
              <span class="label-text font-semibold">Nume Complet</span>
            </label>
            <input 
              v-model="name" 
              type="text" 
              placeholder="Ion Popescu" 
              class="input input-bordered w-full focus:input-primary" 
              required
            />
          </div>

          <div class="form-control w-full">
            <label class="label">
              <span class="label-text font-semibold">Email</span>
            </label>
            <input 
              v-model="email" 
              type="email" 
              placeholder="nume@exemplu.com" 
              class="input input-bordered w-full focus:input-primary" 
              required 
            />
          </div>

          <div class="form-control w-full">
            <label class="label">
              <span class="label-text font-semibold">Parolă</span>
            </label>
            <input 
              v-model="password" 
              type="password" 
              placeholder="********" 
              class="input input-bordered w-full focus:input-primary" 
              required 
            />
          </div>

          <div class="form-control w-full">
            <label class="label">
              <span class="label-text font-semibold">Confirmă Parola</span>
            </label>
            <input 
              v-model="confirmPassword" 
              type="password" 
              placeholder="********" 
              class="input input-bordered w-full focus:input-primary" 
              required 
            />
          </div>

          <div v-if="error" class="alert alert-error text-sm py-2 mt-2 flex">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>{{ error }}</span>
          </div>

          <button type="submit" class="btn btn-primary w-full mt-6 text-white" :disabled="loading">
            <span v-if="loading" class="loading loading-spinner"></span>
            Înregistrează-te
          </button>
        </form>

        <div class="divider">SAU</div>
        <p class="text-center text-sm">
          Ai deja un cont? 
          <router-link to="/login" class="link link-primary no-underline hover:underline font-bold">
            Autentifică-te aici
          </router-link>
        </p>

      </div>
    </div>
  </div>
  <MainFooter />
</template>