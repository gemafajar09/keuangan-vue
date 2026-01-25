<script setup lang="ts">
import { Settings } from 'lucide-vue-next';
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section -->
    <div class="bg-linear-to-r from-gray-600 to-slate-700 dark:from-gray-700 dark:to-slate-800 rounded-2xl p-6 md:p-8 shadow-lg dark:shadow-dark-900/50 border border-gray-400/20 dark:border-gray-600/20 transition-colors duration-300">
      <div class="flex items-center gap-4">
        <div class="p-4 bg-white/20 dark:bg-white/10 rounded-2xl backdrop-blur-sm">
          <Settings :size="32" class="text-white" />
        </div>
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">Pengaturan</h1>
          <p class="text-gray-100 dark:text-gray-200 text-sm">Kelola pengaturan aplikasi Anda</p>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="bg-white dark:bg-dark-800 rounded-2xl p-8 md:p-12 shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 transition-colors duration-300">
      <div class="flex flex-col items-center justify-center py-12">
        <div class="p-6 bg-gray-50 dark:bg-gray-700/30 rounded-full mb-6">
          <Settings :size="64" class="text-gray-600 dark:text-gray-400" />
        </div>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Halaman Pengaturan</h2>
        <p class="text-gray-500 dark:text-gray-400 text-center max-w-md">
          Fitur ini sedang dalam pengembangan. Anda akan dapat mengatur preferensi aplikasi.
        </p>
        <div class="mt-8 px-6 py-3 bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-300 rounded-xl border border-gray-200 dark:border-gray-600 font-medium">
          Coming Soon
        </div>
      </div>
    </div>
  </div>
</template>
