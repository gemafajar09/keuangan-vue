import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authApi } from '@/api/auth';
import type { User } from '@/types/User';
import type { LoginCredential } from '@/types/auth';

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null);
    const loading = ref(false);

    const isAuthenticated = computed(() => !!user.value);

    async function login(credentials: LoginCredential) {
        loading.value = true;
        try {
            const res = await authApi.login(credentials);
            await fetchUser();
            return res;
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        } finally {
            loading.value = false;
        }
    }

    async function register(data: any) {
        loading.value = true;
        try {
            const res = await authApi.register(data);
            await fetchUser();
            return res;
        } catch (error) {
            console.error('Registration failed', error);
            throw error;
        } finally {
            loading.value = false;
        }
    }

    async function logout() {
        loading.value = true;
        try {
            await authApi.logout();
            user.value = null;
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            loading.value = false;
        }
    }

    async function fetchUser() {
        loading.value = true;
        try {
            const { data } = await authApi.me();
            user.value = (data as any).data || data;
        } catch (error) {
            user.value = null;
            throw error;
        } finally {
            loading.value = false;
        }
    }

    return {
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        fetchUser
    };
});
