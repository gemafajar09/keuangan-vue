<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { accountApi } from '@/api/account';
import { transactionApi } from '@/api/transaction';
import { Trash2 } from 'lucide-vue-next';
import type { Account } from '@/types/Account';
import type { TransactionPayload } from '@/types/Transaction';

const router = useRouter();
const accounts = ref<Account[]>([]);
const loading = ref(false);
const submitting = ref(false);

const form = reactive<TransactionPayload>({
    transactionDate: new Date().toISOString().split('T')[0] || '',
    reference: '',
    description: '',
    details: [
        { accountId: 0, debit: 0, credit: 0 }
    ]
});

const fetchAccounts = async () => {
    loading.value = true;
    try {
        const response = await accountApi.getAccounts();
        accounts.value = response.data || [];
    } catch (error) {
        console.error('Failed to fetch accounts:', error);
    } finally {
        loading.value = false;
    }
};

const addDetail = () => {
    form.details.push({ accountId: 0, debit: 0, credit: 0 });
};

const removeDetail = (index: number) => {
    if (form.details.length > 1) {
        form.details.splice(index, 1);
    }
};

const submitForm = async () => {
    submitting.value = true;
    try {
        // Validate payload structure matches requirement
        const payload: TransactionPayload = {
            transactionDate: form.transactionDate,
            reference: form.reference,
            description: form.description,
            details: form.details.map(d => ({
                accountId: d.accountId,
                debit: Number(d.debit),
                credit: Number(d.credit)
            }))
        };

        await transactionApi.storeTransaction(payload);
        router.push({ name: 'transactions' }); // Navigate back to list or dashboard
    } catch (error) {
        console.error('Failed to submit transaction:', error);
        alert('Failed to submit transaction');
    } finally {
        submitting.value = false;
    }
};

onMounted(() => {
    fetchAccounts();
});
</script>

<template>
    <div class="p-6">
        <div class="mb-6 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-800">New Transaction</h1>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
            <form @submit.prevent="submitForm">
                <!-- Header Info -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                        <input 
                            v-model="form.transactionDate" 
                            type="date" 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            required
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Reference</label>
                        <input 
                            v-model="form.reference" 
                            type="text" 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="e.g. INV-001"
                        >
                    </div>
                </div>

                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea 
                        v-model="form.description" 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        rows="3"
                    ></textarea>
                </div>

                <!-- Transaction Details -->
                <div class="mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h2 class="text-lg font-semibold text-gray-700">Details</h2>
                        <button 
                            type="button" 
                            @click="addDetail"
                            class="px-4 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-sm font-medium"
                        >
                            + Add Line
                        </button>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="bg-gray-50 border-b">
                                    <th class="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-5/12">Account</th>
                                    <th class="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-3/12">Debit</th>
                                    <th class="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-3/12">Credit</th>
                                    <th class="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/12"></th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                <tr v-for="(detail, index) in form.details" :key="index">
                                    <td class="px-4 py-2">
                                        <select 
                                            v-model="detail.accountId"
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            required
                                        >
                                            <option :value="0" disabled>Select Account</option>
                                            <option v-for="acc in accounts" :key="acc.id" :value="acc.id">
                                                {{ acc.code }} - {{ acc.name }}
                                            </option>
                                        </select>
                                    </td>
                                    <td class="px-4 py-2">
                                        <input 
                                            v-model="detail.debit" 
                                            type="number" 
                                            min="0"
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        >
                                    </td>
                                    <td class="px-4 py-2">
                                        <input 
                                            v-model="detail.credit" 
                                            type="number" 
                                            min="0"
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        >
                                    </td>
                                    <td class="px-4 py-2 text-center">
                                        <button 
                                            v-if="form.details.length > 1"
                                            type="button" 
                                            @click="removeDetail(index)"
                                            class="text-red-500 hover:text-red-700"
                                        >
                                            <span class="sr-only">Remove</span>
                                            <Trash2 :size="20" />
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="flex justify-end pt-6 border-t">
                    <button 
                        type="button" 
                        @click="router.back()"
                        class="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 mr-4"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        :disabled="submitting"
                        class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {{ submitting ? 'Saving...' : 'Save Transaction' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
