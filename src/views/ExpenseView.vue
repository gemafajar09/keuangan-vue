<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { financeApi } from '@/api/finance';
import type { Expense } from '@/types/Expense';
import DataTable from '@/components/DataTable.vue';
import { Plus, Pencil, Trash2 } from 'lucide-vue-next';

const router = useRouter();
const expenses = ref<Expense[]>([]);
const loading = ref(false);

const headers = [
    { text: 'Tanggal', value: 'tanggal', class: 'w-1/6' },
    { text: 'Category', value: 'category', class: 'w-1/6' },
    { text: 'Keterangan', value: 'keterangan', class: 'w-3/6' },
    { text: 'Nominal', value: 'nominal', class: 'w-1/6 text-right' },
    { text: 'Actions', value: 'actions', class: 'w-1/12' },
];

const fetchExpenses = async () => {
    loading.value = true;
    try {
        const response = await financeApi.getExpenses();
        // Handle response wrapper if necessary, assuming direct array or data property
        expenses.value = response.data || [];
    } catch (error) {
        console.error('Failed to fetch expenses:', error);
    } finally {
        loading.value = false;
    }
};

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID');
};

onMounted(() => {
    fetchExpenses();
});
</script>

<template>
    <div class="space-y-6">
        <!-- Header Section with modern design -->
        <div class="bg-linear-to-r from-red-500 to-rose-600 dark:from-red-700 dark:to-rose-800 rounded-2xl p-6 md:p-8 shadow-lg dark:shadow-dark-900/50 border border-red-400/20 dark:border-red-600/20 transition-colors duration-300">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">Pengeluaran</h1>
                    <p class="text-red-100 dark:text-red-200 text-sm">Kelola semua pengeluaran Anda</p>
                </div>
                <button
                    @click="router.push({ name: 'expense-create' })"
                    class="px-6 py-3 bg-white dark:bg-dark-800 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-dark-700 transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 border border-red-200 dark:border-red-800"
                >
                    <Plus :size="20" />
                    Tambah Pengeluaran
                </button>
            </div>
        </div>

        <!-- Data Table Section -->
        <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 p-6 transition-colors duration-300">
            <DataTable :headers="headers" :items="expenses" :loading="loading">
                <template #tanggal="{ item }">
                    <span class="text-gray-900 dark:text-white font-medium">{{ formatDate(item.tanggal) }}</span>
                </template>
                <template #category="{ item }">
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800">
                        {{ item.category }}
                    </span>
                </template>
                <template #keterangan="{ item }">
                    <span class="text-gray-700 dark:text-gray-300">{{ item.keterangan }}</span>
                </template>
                <template #nominal="{ item }">
                    <div class="text-right font-bold text-red-600 dark:text-red-400">
                        {{ formatCurrency(item.nominal) }}
                    </div>
                </template>
                <template>
                    <div class="flex items-center justify-center gap-2">
                        <button class="p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200">
                            <Pencil :size="20" />
                        </button>
                        <button class="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200">
                            <Trash2 :size="20" />
                        </button>
                    </div>
                </template>
            </DataTable>
        </div>
    </div>
</template>
