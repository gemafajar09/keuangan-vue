import { useApi } from '@/composables/useApi';
import { ENDPOINTS } from '@/constants/endpoints';
import type { TransactionPayload } from '@/types/Transaction';

const { post } = useApi();

export const transactionApi = {
    async storeTransaction(data: TransactionPayload) {
        return post<any>(ENDPOINTS.TRANSACTION.TRANSACTION, data);
    }
};
