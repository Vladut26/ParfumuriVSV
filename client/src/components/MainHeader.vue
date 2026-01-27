<script setup>
import { ref } from 'vue'
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const productsStore = useProductStore()
const authStore = useAuthStore()
const router = useRouter()
const isMobileSearchOpen = ref(false)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="bg-base-100 shadow-md sticky top-0 z-50">
    <div class="navbar px-2 md:px-8">
      <div class="navbar-start w-auto mr-2">
        <router-link
          to="/"
          class="btn btn-ghost normal-case text-lg md:text-2xl font-serif px-1 md:px-4"
        >
          ✨ <span class="hidden xs:inline">Parfumuri</span> VsV
        </router-link>
      </div>

      <div class="navbar-center hidden md:flex flex-1 justify-center max-w-2xl mx-auto">
        <div class="form-control w-full">
          <input
            type="text"
            placeholder="Caută parfumul tău preferat..."
            class="input input-bordered w-full"
            v-model="productsStore.searchQuery"
          />
        </div>
      </div>

      <div class="navbar-end w-auto flex-1 md:flex-none gap-1 md:gap-2 justify-end">
        <button
          class="btn btn-ghost btn-circle btn-sm md:hidden"
          @click="isMobileSearchOpen = !isMobileSearchOpen"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <div v-if="!authStore.user" class="flex items-center gap-1 md:gap-2">
          <router-link to="/login" class="btn btn-ghost btn-sm px-2 md:px-3"> Login </router-link>
          <router-link to="/register" class="btn btn-primary btn-sm text-white px-2 md:px-3">
            Register
          </router-link>
        </div>

        <div v-else class="flex items-center gap-2">
          <span class="hidden lg:inline text-sm mr-2 font-semibold truncate max-w-[150px]">
            Salut, {{ authStore.user.displayName || authStore.user.email?.split('@')[0] }}
          </span>

          <div class="dropdown dropdown-end">
            <label
              tabindex="0"
              class="btn btn-ghost btn-circle avatar border border-gray-200 w-8 h-8 md:w-10 md:h-10"
            >
              <div
                class="w-full h-full rounded-full bg-neutral text-neutral-content grid place-items-center"
              >
                <span class="text-sm md:text-xl uppercase">
                  {{
                    authStore.user.displayName
                      ? authStore.user.displayName[0]
                      : authStore.user.email
                        ? authStore.user.email[0]
                        : 'U'
                  }}
                </span>
              </div>
            </label>
            <ul
              tabindex="0"
              class="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
            >
              <li>
                <router-link to="/account" class="justify-between">
                  Contul Meu <span class="badge badge-sm badge-ghost">Nou</span>
                </router-link>
              </li>
              <li class="md:hidden"><div class="divider my-0"></div></li>
              <li class="md:hidden disabled">
                <a class="text-gray-400 text-xs">{{ authStore.user.email }}</a>
              </li>
              <div class="divider my-0"></div>
              <li><a @click="handleLogout" class="text-error font-bold">Delogare</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="isMobileSearchOpen"
      class="p-2 bg-base-100 md:hidden border-t border-base-200 animate-fade-in-down"
    >
      <input
        type="text"
        placeholder="Caută parfum..."
        class="input input-bordered w-full input-sm"
        v-model="productsStore.searchQuery"
        autofocus
      />
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in-down {
  animation: fadeInDown 0.2s ease-out;
}
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
