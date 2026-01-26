<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth'; 
import MainHeader from '@/components/MainHeader.vue';
import MainFooter from '@/components/MainFooter.vue';

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');

const router = useRouter();
const authStore = useAuthStore(); 

const handleLogin = async () => {
  error.value = '';
  loading.value = true;

  try {
    await authStore.login(email.value, password.value);
    
    console.log("Login success!");
    router.push('/account'); 

  } catch (err) {
    console.error(err);
    error.value = err.response?.data?.error || "Email sau parolă incorectă.";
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
          <h2 class="text-3xl font-bold font-serif text-base-content">Bine ai revenit!</h2>
          <p class="text-sm text-gray-500 mt-2">Loghează-te pentru a continua cumpărăturile</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          
          <div class="form-control w-full">
            <label class="label"><span class="label-text font-semibold">Email</span></label>
            <input v-model="email" type="email" placeholder="nume@exemplu.com" class="input input-bordered w-full focus:input-primary" required />
          </div>

          <div class="form-control w-full">
            <label class="label"><span class="label-text font-semibold">Parolă</span></label>
            <input v-model="password" type="password" placeholder="********" class="input input-bordered w-full focus:input-primary" required />
            <label class="label">
              <a href="#" class="label-text-alt link link-hover text-gray-500">Ai uitat parola?</a>
            </label>
          </div>

          <div v-if="error" class="alert alert-error text-sm py-2 mt-2">
             <span>{{ error }}</span>
          </div>

          <button type="submit" class="btn btn-primary w-full mt-6 text-white" :disabled="loading">
            <span v-if="loading" class="loading loading-spinner"></span>
            Logare
          </button>
        </form>

        <div class="divider">NU AI CONT?</div>
        
        <div class="text-center">
          <router-link to="/register" class="btn btn-outline btn-block">
            Creează un cont nou
          </router-link>
        </div>

      </div>
    </div>
  </div>
  <MainFooter />
</template>