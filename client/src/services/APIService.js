import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const apiClient = axios.create({
  baseURL: baseURL, 
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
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
  },
  getUsers(){
    return apiClient.get('/api/users');
  },
  updateUserRole(userId, newRole){
    return apiClient.put(`/api/users/${userId}/role`, { role: newRole });
  },
  createProduct(productData) {
    return apiClient.post('/api/products', productData);
  },
  updateProduct(id, productData) {
    return apiClient.put(`/api/products/${id}`, productData);
  },
  deleteProduct(id) {
    return apiClient.delete(`/api/products/${id}`);
  }
};