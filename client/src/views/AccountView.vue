<script setup>
import MainHeader from '@/components/MainHeader.vue'
import MainFooter from '@/components/MainFooter.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loading = ref(false)

const user = ref({
  name: 'Vladut',
  email: 'vlad@vlad.com',
  phone: '0722 123 456',
  address: 'Calea Dorobanti nr. 31, București',
  joinDate: 'Ianuarie 2024',
})

const orders = ref([
  { id: '1', date: '23 Ian 2026', total: 450.0, status: 'Livrat', items: 2 },
  { id: '2', date: '15 Dec 2025', total: 1250.5, status: 'Procesare', items: 4 },
  { id: '3', date: '01 Nov 2025', total: 200.0, status: 'Anulat', items: 1 },
])

const handleLogout = () => {
  if (confirm('Ești sigur că vrei să te deloghezi?')) {
    console.log('Utilizatorul s-a delogat.')
    router.push('/login')
  }
}

const updateProfile = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    alert('Datele au fost actualizate cu succes!')
  }, 1000)
}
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
                  <span>Avatar</span>
                </div>
              </div>
              <h2 class="card-title">{{ user.name }}</h2>
              <p class="text-gray-500 text-sm">{{ user.email }}</p>
              <div class="badge badge-primary badge-outline mt-2">
                Membru din {{ user.joinDate }}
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  class="inline-block w-8 h-8 stroke-current"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  ></path>
                </svg>
              </div>
              <div class="stat-title">Comenzi Totale</div>
              <div class="stat-value text-primary">{{ orders.length }}</div>
              <div class="stat-desc">În ultimul an</div>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-2/3 space-y-6">
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title mb-4">Istoric Comenzi</h3>

              <div class="overflow-x-auto">
                <table class="table table-zebra w-full">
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
                        <span
                          class="badge"
                          :class="{
                            'badge-success': order.status === 'Livrat',
                            'badge-warning': order.status === 'Procesare',
                            'badge-error': order.status === 'Anulat',
                          }"
                        >
                          {{ order.status }}
                        </span>
                      </td>
                      <td>
                        <button class="btn btn-ghost btn-xs">Vezi detalii</button>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div v-if="orders.length === 0" class="text-center py-4 text-gray-500">
                  Nu ai plasat nicio comandă încă.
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
                  <input v-model="user.name" type="text" class="input input-bordered" />
                </div>

                <div class="form-control">
                  <label class="label"><span class="label-text">Telefon</span></label>
                  <input v-model="user.phone" type="text" class="input input-bordered" />
                </div>

                <div class="form-control md:col-span-2">
                  <label class="label"><span class="label-text pe-2">Adresă Livrare</span></label>
                  <input v-model="user.address" type="text" class="input input-bordered" />
                </div>

                <div class="form-control md:col-span-2 mt-4">
                  <button type="submit" class="btn btn-primary" :disabled="loading">
                    <span v-if="loading" class="loading loading-spinner"></span>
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
