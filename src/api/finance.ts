import { useApi } from '@/composables/useApi';
import { ENDPOINTS } from '@/constants/endpoints';
import type { Income } from '@/types/Income';
import type { Expense } from '@/types/Expense';
import type { Installment } from '@/types/Installment';

const { get, post, del } = useApi();

export const financeApi = {
    async getIncomes(params?: any) {
        return get<Income[]>(ENDPOINTS.INCOME.INCOME, { params });
    },
    async storeIncome(data: Partial<Income>) {
        return post<Income>(ENDPOINTS.INCOME.INCOME_STORE, data);
    },
    async updateIncome(id: number, data: Partial<Income>) {
        return post<Income>(`${ENDPOINTS.INCOME.INCOME}/${id}`, data);
    },
    async deleteIncome(id: number) {
        const url = ENDPOINTS.TRANSACTION.TRANSACTION_DELETE.replace(':id', id.toString());
        return del(url);
    },

    async getExpenses(params?: any) {
        return get<Expense[]>(ENDPOINTS.EXPENSE.EXPENSES, { params });
    },
    async storeExpense(data: Partial<Expense>) {
        return post<Expense>(ENDPOINTS.EXPENSE.EXPENSES_STORE, data);
    },
    async updateExpense(id: number, data: Partial<Expense>) {
        return post<Expense>(`${ENDPOINTS.EXPENSE.EXPENSES}/${id}`, data);
    },
    async deleteExpense(id: number) {
        const url = ENDPOINTS.TRANSACTION.TRANSACTION_DELETE.replace(':id', id.toString());
        return del(url);
    },

    async getInstallments(params?: any) {
        return get<Installment[]>(ENDPOINTS.INSTALLMENT.INSTALLMENT, { params });
    },
    async storeInstallment(data: Partial<Installment>) {
        return post<Installment>(ENDPOINTS.INSTALLMENT.INSTALLMENT, data);
    },

    async payInstallment(id: number, data?: any) {
        const url = ENDPOINTS.INSTALLMENT.INSTALLMENT_PAY.replace(':id', id.toString());
        return post(url, data);
    },

    async deleteTransaction(id: number) {
        const url = ENDPOINTS.TRANSACTION.TRANSACTION_DELETE.replace(':id', id.toString());
        return del(url);
    }
};
