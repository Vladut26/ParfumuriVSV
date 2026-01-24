import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000', 
  headers: {
    'Content-Type': 'application/json'
  }
});

export default {
  getStatus() {
    return apiClient.get('/api/status');
  },
  getProducts() {
    return apiClient.get('/api/products');
  },
  getProductById(id) {
    return apiClient.get(`/api/products/${id}`);
  }
};