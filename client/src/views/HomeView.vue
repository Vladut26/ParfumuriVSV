<script setup>
import { ref, onMounted } from 'vue';
import ApiService from '../services/APIService';

const serverMessage = ref('');
const loading = ref(false);
const error = ref(null);

const checkConnection = async () => {
  loading.value = true;
  error.value = null;
  
  try {
    const response = await ApiService.getStatus();
    serverMessage.value = response.data; 
  } catch (err) {
    error.value = 'Nu s-a putut conecta la server via API.';
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  checkConnection();
});
</script>

<template>
  <main>
    <h1>Bine ai venit pe Site-ul meu de parfumuri</h1>
    
    <div class="status-box">
      <h2>Status Conexiune Backend:</h2>
      
      <p v-if="loading">Se verifică conexiunea...</p>
      
      <div v-else-if="serverMessage" class="success">
        <p><strong>Mesaj:</strong> {{ serverMessage.message }}</p>
        <p><strong>Dată Server:</strong> {{ serverMessage.timestamp }}</p>
      </div>

      <p v-else-if="error" class="error">{{ error }}</p>
      
      <button @click="checkConnection">Verifică din nou</button>
    </div>
  </main>
</template>

<style scoped>
.status-box {
  border: 1px solid #ddd;
  padding: 20px;
  margin-top: 20px;
  border-radius: 8px;
  background-color: #f9f9f9;
}
.success {
  color: green;
}
.error {
  color: red;
}
button {
  margin-top: 10px;
  padding: 8px 16px;
  cursor: pointer;
}
</style>