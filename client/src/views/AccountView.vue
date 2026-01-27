<script setup>
import MainHeader from '@/components/MainHeader.vue'
import MainFooter from '@/components/MainFooter.vue'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth' 

const router = useRouter()
const authStore = useAuthStore()
const loading = ref(false)

const formData = ref({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phoneNumber || '', 
  address: '' 
})

const joinDate = computed(() => {
  if (authStore.user?.metadata?.creationTime) {
    const date = new Date(authStore.user.metadata.creationTime)
    return date.toLocaleDateString('ro-RO', { month: 'long', year: 'numeric' })
  }
  return 'Recent'
})

const orders = ref([])

const handleLogout = async () => {
  if (confirm('Ești sigur că vrei să te deloghezi?')) {
    await authStore.logout()
    router.push('/login')
  }
}

const updateProfile = () => {
  console.log("Nu e implementat")
}

onMounted(() => {
    if(authStore.user) {
        formData.value.name = authStore.user.name || '';
        formData.value.email = authStore.user.email || '';
    }
})
</script>

<template>
  <MainHeader />
  <div class="min-h-screen bg-base-200 py-10 px-4">
    <div class="container mx-auto max-w-6xl">
      <h1 class="text-3xl font-serif font-bold mb-8 text-base-content">Contul Meu</h1>

      <div class="flex flex-col lg:flex-row gap-6">
        
        <div class="w-full lg:w-1/3 space-y-6">
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body items-center text-center">
              <div class="avatar placeholder mb-4">
                <div class="bg-neutral text-neutral-content rounded-full w-24">
                  <span class="text-3xl">{{ formData.name ? formData.name.charAt(0).toUpperCase() : 'U' }}</span>
                </div>
              </div>
              
              <h2 class="card-title">{{ formData.name || 'Utilizator' }}</h2>
              <p class="text-gray-500 text-sm">{{ formData.email }}</p>
              
              <div class="badge badge-primary badge-outline mt-2 capitalize">
                Membru din {{ joinDate }}
              </div>

              <div class="card-actions w-full mt-6">
                <button @click="handleLogout" class="btn btn-outline btn-error btn-sm w-full">
                  Delogare
                </button>
              </div>
            </div>
          </div>

          <div class="stats shadow w-full bg-base-100">
            <div class="stat">
              <div class="stat-figure text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
              </div>
              <div class="stat-title">Comenzi Totale</div>
              <div class="stat-value text-primary">{{ orders.length }}</div>
              <div class="stat-desc">Toate timpurile</div>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-2/3 space-y-6">
          
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title mb-4">Istoric Comenzi</h3>

              <div class="overflow-x-auto">
                <table class="table table-zebra w-full" v-if="orders.length > 0">
                  <thead>
                    <tr>
                      <th>Comanda</th>
                      <th>Data</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="order in orders" :key="order.id" class="hover">
                      <td class="font-bold">{{ order.id }}</td>
                      <td>{{ order.date }}</td>
                      <td>{{ order.total }} RON</td>
                      <td>
                        <span class="badge" :class="{
                            'badge-success': order.status === 'Livrat',
                            'badge-warning': order.status === 'Procesare',
                            'badge-error': order.status === 'Anulat',
                          }">
                          {{ order.status }}
                        </span>
                      </td>
                      <td><button class="btn btn-ghost btn-xs">Vezi detalii</button></td>
                    </tr>
                  </tbody>
                </table>

                <div v-else class="text-center py-10 flex flex-col items-center justify-center text-gray-500">
                   <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mb-2 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                   <p>Nu ai plasat nicio comandă încă.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title mb-4">Date Personale</h3>
              <form @submit.prevent="updateProfile" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="form-control">
                  <label class="label"><span class="label-text">Nume Complet</span></label>
                  <input v-model="formData.name" type="text" class="input input-bordered" />
                </div>

                <div class="form-control">
                  <label class="label"><span class="label-text">Email</span></label>
                  <input v-model="formData.email" type="email" class="input input-bordered" disabled />
                </div>

                <div class="form-control">
                  <label class="label"><span class="label-text">Telefon</span></label>
                  <input v-model="formData.phone" type="text" class="input input-bordered" placeholder="Adaugă telefon" />
                </div>

                <div class="form-control md:col-span-2">
                  <label class="label"><span class="label-text pe-2">Adresă Livrare</span></label>
                  <input v-model="formData.address" type="text" class="input input-bordered" placeholder="Adaugă adresa" />
                </div>

                <div class="form-control md:col-span-2 mt-4">
                  <button type="submit" class="btn btn-primary" :disabled="loading">
                    Salvează Modificările
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <MainFooter />
</template>