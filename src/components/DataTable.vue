<script setup lang="ts">
import { Inbox } from 'lucide-vue-next';

const props = defineProps<{
    headers: { text: string; value: string; class?: string }[];
    items: any[];
    loading?: boolean;
}>();

</script>

<template>
    <div class="overflow-x-auto bg-white dark:bg-dark-800 rounded-lg shadow-sm border border-gray-200 dark:border-dark-700 transition-colors duration-300">
        <table class="w-full text-left border-collapse">
            <thead>
                <tr class="bg-gray-50 dark:bg-dark-700 border-b border-gray-200 dark:border-dark-600">
                    <th
                        v-for="header in headers"
                        :key="header.value"
                        class="px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider"
                        :class="header.class"
                    >
                        {{ header.text }}
                    </th>
                </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-dark-600">
                <!-- Loading State -->
                <tr v-if="loading">
                    <td :colspan="headers.length" class="px-6 py-12 text-center">
                        <div class="flex flex-col items-center justify-center gap-3">
                            <div class="w-10 h-10 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"></div>
                            <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">Loading data...</p>
                        </div>
                    </td>
                </tr>

                <!-- Empty State -->
                <tr v-else-if="items.length === 0">
                    <td :colspan="headers.length" class="px-6 py-12 text-center">
                        <div class="flex flex-col items-center justify-center gap-3">
                            <Inbox :size="64" class="text-gray-300 dark:text-gray-600" />
                            <div>
                                <p class="text-gray-500 dark:text-gray-400 font-semibold">Tidak ada data</p>
                                <p class="text-sm text-gray-400 dark:text-gray-500 mt-1">Belum ada data untuk ditampilkan</p>
                            </div>
                        </div>
                    </td>
                </tr>

                <!-- Data Rows -->
                <tr v-else v-for="(item, index) in items" :key="index" class="hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors duration-200">
                    <td
                        v-for="header in headers"
                        :key="header.value"
                        class="px-6 py-4 text-sm text-gray-700 dark:text-gray-300"
                    >
                        <slot :name="header.value" :item="item">
                            {{ item[header.value] }}
                        </slot>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
