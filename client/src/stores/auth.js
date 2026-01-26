import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import APIService from '../services/APIService';

export const useAuthStore = defineStore('auth', () => {
    const storedUser = localStorage.getItem('user');
    const user = ref(storedUser ? JSON.parse(storedUser) : null);

    const token = ref(localStorage.getItem('token') || null);
    const isAuthenticated = ref(!!token.value);

    const register = async (payload) => {
        try {
            const response = await APIService.register(payload);

            token.value = response.data.token;
            user.value = response.data.user;
            isAuthenticated.value = true;

            localStorage.setItem('token', token.value);
            localStorage.setItem('user', JSON.stringify(user.value));

            return true;
        } catch (error) {
            console.error("Eroare în Store la Register:", error);
        }
    };

    const login = async (email, password) => {
        try {
            const response = await APIService.login({ email, password });

            token.value = response.data.token;
            user.value = response.data.user;
            isAuthenticated.value = true;

            localStorage.setItem('token', token.value);
            localStorage.setItem('user', JSON.stringify(user.value));

            return true;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };
    const isAdmin=computed(()=>{
        return user.value && user.value.role==='admin';
    });

    const logout = () => {
        token.value = null;
        user.value = null;
        isAuthenticated.value = false;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return {
        user,
        token,
        isAuthenticated,
        login,
        logout,
        register,
        isAdmin
    };
});