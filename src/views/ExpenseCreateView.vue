<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { financeApi } from '@/api/finance';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const submitting = ref(false);

const form = reactive({
    category: 'Operational', // Default
    nominal: 0,
    tanggal: new Date().toISOString().split('T')[0],
    keterangan: ''
});

const submitForm = async () => {
    submitting.value = true;
    try {
        const payload = {
            userId: authStore.user?.id || 9007199254740991, // Default or from store
            category: form.category,
            nominal: Number(form.nominal),
            tanggal: form.tanggal,
            keterangan: form.keterangan
        };

        await financeApi.storeExpense(payload);
        router.push({ name: 'expense' }); // Redirect back to list
    } catch (error) {
        console.error('Failed to save expense:', error);
        alert('Failed to save expense');
    } finally {
        submitting.value = false;
    }
};
</script>

<template>
    <div class="max-w-2xl mx-auto">
        <div class="mb-6 flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-900">Tambah Pengeluaran</h1>
            <button 
                @click="router.back()"
                class="text-gray-600 hover:text-gray-900"
            >
                &larr; Kembali
            </button>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
            <form @submit.prevent="submitForm">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                        <input 
                            v-model="form.tanggal" 
                            type="date" 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            required
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                             v-model="form.category"
                             class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                            <option value="Operational">Operational</option>
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Others">Others</option>
                        </select>
                         <!-- Fallback text input if free text is needed -->
                        <!-- <input 
                            v-model="form.category" 
                            type="text" 
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="e.g. Operational, Food, Transport"
                            required
                        > -->
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nominal</label>
                        <input 
                            v-model="form.nominal" 
                            type="number" 
                            min="0"
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            required
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
                        <textarea 
                            v-model="form.keterangan" 
                            rows="4"
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                            required
                        ></textarea>
                    </div>
                </div>
                
                <div class="mt-6 flex justify-end gap-3">
                    <button 
                        type="button" 
                        @click="router.back()"
                        class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 font-medium"
                    >
                        Batal
                    </button>
                    <button 
                        type="submit" 
                        :disabled="submitting"
                        class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium disabled:opacity-50"
                    >
                        {{ submitting ? 'Simpan...' : 'Simpan' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
