<script setup lang="ts">
import { BarChart3 } from 'lucide-vue-next';
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section -->
    <div class="bg-linear-to-r from-purple-500 to-violet-600 dark:from-purple-700 dark:to-violet-800 rounded-2xl p-6 md:p-8 shadow-lg dark:shadow-dark-900/50 border border-purple-400/20 dark:border-purple-600/20 transition-colors duration-300">
      <div class="flex items-center gap-4">
        <div class="p-4 bg-white/20 dark:bg-white/10 rounded-2xl backdrop-blur-sm">
          <BarChart3 :size="32" class="text-white" />
        </div>
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">Laporan</h1>
          <p class="text-purple-100 dark:text-purple-200 text-sm">Lihat laporan keuangan Anda</p>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="bg-white dark:bg-dark-800 rounded-2xl p-8 md:p-12 shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 transition-colors duration-300">
      <div class="flex flex-col items-center justify-center py-12">
        <div class="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-full mb-6">
          <BarChart3 :size="64" class="text-purple-600 dark:text-purple-400" />
        </div>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Module Laporan</h2>
        <p class="text-gray-500 dark:text-gray-400 text-center max-w-md">
          Fitur ini sedang dalam pengembangan. Anda akan dapat melihat laporan keuangan lengkap.
        </p>
        <div class="mt-8 px-6 py-3 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl border border-purple-200 dark:border-purple-800 font-medium">
          Coming Soon
        </div>
      </div>
    </div>
  </div>
</template>
