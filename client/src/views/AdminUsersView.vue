<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import APIService from '../services/APIService';
import MainHeader from '@/components/MainHeader.vue';
import AdminSubHeader from '@/components/AdminSubHeader.vue';
const users = ref([]);
const authStore = useAuthStore();

const fetchUsers = async () => {
  try {
    const res = await APIService.getUsers();
    users.value = res.data;
  } catch (err) {
    console.error(err);
    alert("Nu ai acces sau a apărut o eroare la încărcarea utilizatorilor.");
  }
};

const changeRole = async (user) => {
  const newRole = user.role === 'admin' ? 'user' : 'admin';
  
  if (!confirm(`Ești sigur că schimbi rolul lui ${user.name} în ${newRole}?`)) return;

  try {
    await APIService.updateUserRole(user.id, newRole);
    
    user.role = newRole; 
  } catch (err) {
    console.error(err);
    alert("Eroare la schimbarea rolului. Verifică consola.");
  }
};

onMounted(() => {
  fetchUsers();
});
</script>

<template>
    <MainHeader />
     <AdminSubHeader 
      v-if="authStore.isAdmin" 
      @open-create="openCreateModal"
    />
  <div class="container mx-auto p-8">
    
    <div class="flex justify-between items-center mb-6">
       <h1 class="text-3xl font-bold">Administrare Utilizatori</h1>
       <div class="badge badge-lg">{{ users.length }} utilizatori</div>
    </div>
    
    <div class="overflow-x-auto">
      <table class="table w-full bg-base-100 shadow-xl rounded-lg">
        <thead class="bg-base-200">
          <tr>
            <th>Nume</th>
            <th>Email</th>
            <th>Rol Curent</th>
            <th>Acțiuni</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="hover">
            <td class="font-bold">
              <div class="flex items-center space-x-3">
                <div class="avatar placeholder">
                  <div class="bg-neutral-focus text-neutral-content rounded-full w-8">
                    <span class="text-xs">{{ user.name.charAt(0) }}</span>
                  </div>
                </div>
                <div>{{ user.name }}</div>
              </div>
            </td>
            <td>{{ user.email }}</td>
            <td>
              <span :class="{'badge badge-primary': user.role === 'admin', 'badge badge-ghost': user.role === 'user'}">
                {{ user.role.toUpperCase() }}
              </span>
            </td>
            <td>
              <button 
                v-if="user.email !== authStore.user?.email"
                @click="changeRole(user)"
                class="btn btn-xs btn-outline"
                :class="user.role === 'admin' ? 'btn-warning' : 'btn-success'"
              >
                Da-i rol de  {{ user.role === 'admin' ? 'User' : 'Admin' }}
              </button>
              <span v-else class="text-xs text-gray-400 italic">Tu</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>