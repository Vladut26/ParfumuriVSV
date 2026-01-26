<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8">
    
    <div class="flex-1">
      <router-link to="/" class="btn btn-ghost normal-case text-2xl font-serif">
        ✨ Parfumuri VsV
      </router-link>
    </div>

    <div class="flex-none gap-2">
      
      <div v-if="!authStore.user" class="flex gap-2">
        <router-link to="/login" class="btn btn-ghost btn-sm">
          Login
        </router-link>

        <router-link to="/register" class="btn btn-primary btn-sm text-white">
          Register
        </router-link>
      </div>

      <div v-else class="flex items-center gap-2">
        
        <span class="hidden md:inline text-sm mr-2 font-semibold">
          Salut, {{ authStore.user.name }}
        </span>

        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-circle avatar border border-gray-200">
            <div class="w-10 rounded-full bg-neutral text-neutral-content grid place-items-center">
              <span class="text-xl uppercase">{{ authStore.user.name ? authStore.user.name[0] : 'U' }}</span>
            </div>
          </label>
          <ul tabindex="0" class="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
            <li>
              <router-link to="/account" class="justify-between">
                Contul Meu
                <span class="badge badge-sm badge-ghost">Nou</span>
              </router-link>
            </li>
            <div class="divider my-0"></div>
            <li><a @click="handleLogout" class="text-error font-bold">Delogare</a></li>
          </ul>
        </div>
      </div>

      <div class="dropdown dropdown-end ml-2">
        <label tabindex="0" class="btn btn-ghost btn-circle">
          <div class="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <span class="badge badge-sm indicator-item badge-primary">0</span>
          </div>
        </label>
      </div>

    </div>
  </div>
</template>