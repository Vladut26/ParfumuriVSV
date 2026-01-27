import { defineStore } from 'pinia';
import APIService from '../services/APIService';

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        loading: false,
        error: null,
        searchQuery: ''
    }),

       getters: {
        filteredProducts: (state) => {
            if (!state.searchQuery) return state.products;
            
            const query = state.searchQuery.toLowerCase();
            
            return state.products.filter(product => 
                product.name.toLowerCase().includes(query) || 
                (product.brand && product.brand.toLowerCase().includes(query))
            );
        }
    },
    actions: {
        async fetchProducts() {
            this.loading = true;
            this.error = null;
            try {
                const response = await APIService.getProducts();
                this.products = response.data;
            } catch (err) {
                this.error = "Eroare la încărcarea produselor.";
                console.error(err);
            } finally {
                this.loading = false;
            }
        },

        async createProduct(productData) {
            try {
                const response = await APIService.createProduct(productData);
                this.products.push(response.data);
            } catch (err) {
                console.error("Eroare:", err) 
            }
        },

        async updateProduct(id, productData) {
            try {
                await APIService.updateProduct(id, productData);
                const index = this.products.findIndex(p => p.id === id);
                if (index !== -1) {
                    this.products[index] = { ...this.products[index], ...productData };
                }
            } catch (err) {
                console.error("Eroare:", err)
            }
        },

        async deleteProduct(id) {
            try {
                await APIService.deleteProduct(id);
                this.products = this.products.filter(p => p.id !== id);
            } catch (err) {
                console.error("Eroare:", err)
            }
        }
    }
});