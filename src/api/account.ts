import { useApi } from '@/composables/useApi';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Account } from '@/types/Account';

const { get } = useApi();

export const accountApi = {
    async getAccounts(params?: any) {
        return get<Account[]>(ENDPOINTS.ACCOUNT.ACCOUNT, { params });
    }
};
