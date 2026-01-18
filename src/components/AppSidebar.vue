<script setup lang="ts">
import {
  Home, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  BarChart3, 
  Settings, 
  X
} from 'lucide-vue-next';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();


const menuItems = [
  { name: 'Dashboard', path: '/', icon: Home, color: 'blue' },
  { name: 'Pemasukan', path: '/income', icon: TrendingUp, color: 'green' },
  { name: 'Pengeluaran', path: '/expense', icon: TrendingDown, color: 'red' },
  { name: 'Cicilan', path: '/installment', icon: CreditCard, color: 'amber' },
  { name: 'Laporan', path: '/reports', icon: BarChart3, color: 'purple' },
  { name: 'Settings', path: '/settings', icon: Settings, color: 'gray' },
];

function closeMobileSidebar() {
  if (window.innerWidth < 1024) {
    emit('close');
  }
}
</script>

<template>
  <aside 
    :class="[
      'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out flex flex-col shadow-xl z-50',
      
      'lg:relative lg:border-r lg:w-72',
      'fixed bottom-0 left-0 right-0 lg:bottom-auto lg:left-auto lg:right-auto',
      'rounded-t-3xl lg:rounded-none border-t lg:border-t-0',
      'max-h-[85vh] lg:max-h-none lg:h-screen',
      
      isOpen 
        ? 'translate-y-0' 
        : 'translate-y-full lg:translate-y-0'
    ]"
  >
    <div class="lg:hidden pt-3 pb-2 flex justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-700 dark:to-gray-800">
      <div class="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
    </div>
    <div class="p-6 lg:p-8 flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 class="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            FinApp
          </h1>
          <p class="text-xs text-gray-500 font-medium">Finance Manager</p>
        </div>
      </div>
      <button 
        @click="emit('close')" 
        class="lg:hidden text-gray-400 hover:text-gray-600 focus:outline-none transition-all duration-300 p-2 hover:bg-gray-100 rounded-xl"
      >
        <X :size="20" />
      </button>
    </div>

    <nav class="flex-1 px-4 lg:px-6 py-6 space-y-2 overflow-y-auto">
      <p class="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-3 mb-3">Menu</p>
      <router-link 
        v-for="item in menuItems" 
        :key="item.path" 
        :to="item.path"
        @click="closeMobileSidebar"
        class="flex items-center gap-4 py-3 px-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl transition-all duration-300 group relative"
        active-class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 font-semibold shadow-sm border border-blue-100 dark:border-blue-800"
      >
        <div :class="[
          'p-2 rounded-lg transition-all duration-300',
          item.color === 'blue' ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-200' :
          item.color === 'green' ? 'bg-green-100 text-green-600 group-hover:bg-green-200' :
          item.color === 'red' ? 'bg-red-100 text-red-600 group-hover:bg-red-200' :
          item.color === 'amber' ? 'bg-amber-100 text-amber-600 group-hover:bg-amber-200' :
          item.color === 'purple' ? 'bg-purple-100 text-purple-600 group-hover:bg-purple-200' :
          'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
        ]">
          <component 
            :is="item.icon" 
            :size="20" 
            class="transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <span class="font-medium">
          {{ item.name }}
        </span>
      </router-link>
    </nav>


  </aside>
</template>
