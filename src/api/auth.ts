import { useApi } from '@/composables/useApi';
import { ENDPOINTS } from '@/constants/endpoints';
import type { User } from '@/types/User';

const { get, post } = useApi();

export const authApi = {
    async login(credentials: { email: string; password: string }) {
        return post(ENDPOINTS.AUTH.AUTH_LOGIN, credentials);
    },

    async register(data: any) {
        return post(ENDPOINTS.AUTH.AUTH_REGISTER, data);
    },

    async logout() {
        return post(ENDPOINTS.AUTH.AUTH_LOGOUT);
    },

    async refresh() {
        return post(ENDPOINTS.AUTH.AUTH_REFRESH);
    },

    async upload(data: any) {
        return post(ENDPOINTS.AUTH.AUTH_UPLOAD, data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },

    async me() {
        return get<User>(ENDPOINTS.AUTH.AUTH_ME);
    }
};
