import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000', 
  headers: {
    'Content-Type': 'application/json'
  }
});

export default {
  getProducts() {
    return apiClient.get('/api/products');
  },
  getProductById(id) {
    return apiClient.get(`/api/products/${id}`);
  },
  register(userData){
    return apiClient.post('/api/auth/register', userData);
  },
  login(credentials){
    return apiClient.post('/api/auth/login', credentials);
  }
};