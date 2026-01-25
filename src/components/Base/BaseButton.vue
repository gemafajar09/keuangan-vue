<script setup lang="ts">
import { computed } from 'vue';
import { Loader2 } from 'lucide-vue-next';

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'gradient';
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  size?: 'sm' | 'md' | 'lg';
}>(), {
  variant: 'primary',
  loading: false,
  type: 'button',
  size: 'md',
});

const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]';

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-4 py-2 text-sm';
    case 'lg':
      return 'px-8 py-4 text-lg';
    default:
      return 'px-6 py-3 text-base';
  }
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'border border-primary-600/20 dark:border-primary-700/30 text-white bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 hover:from-primary-700 hover:to-primary-800 dark:hover:from-primary-600 dark:hover:to-primary-700 focus:ring-primary-500 dark:focus:ring-primary-600 shadow-lg dark:shadow-primary-900/50 hover:shadow-xl';
    case 'gradient':
      return 'border border-purple-600/20 dark:border-purple-700/30 text-white bg-gradient-purple dark:from-purple-700 dark:to-violet-800 hover:shadow-glow-lg focus:ring-purple-500 dark:focus:ring-purple-600 shadow-lg dark:shadow-purple-900/50 hover:shadow-glow';
    case 'secondary':
      return 'border border-gray-300 dark:border-dark-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-dark-700 hover:bg-gray-50 dark:hover:bg-dark-600 focus:ring-blue-500 dark:focus:ring-blue-600 shadow-md dark:shadow-dark-900/50 hover:shadow-lg';
    case 'danger':
      return 'border border-red-600/20 dark:border-red-700/30 text-white bg-gradient-danger dark:from-red-700 dark:to-rose-800 hover:shadow-glow-danger focus:ring-red-500 dark:focus:ring-red-600 shadow-lg dark:shadow-red-900/50 hover:shadow-xl';
    case 'success':
      return 'border border-green-600/20 dark:border-green-700/30 text-white bg-gradient-success dark:from-green-700 dark:to-emerald-800 hover:shadow-glow-success focus:ring-green-500 dark:focus:ring-green-600 shadow-lg dark:shadow-green-900/50 hover:shadow-xl';
    default:
      return 'border border-primary-600/20 dark:border-primary-700/30 text-white bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 hover:from-primary-700 hover:to-primary-800 dark:hover:from-primary-600 dark:hover:to-primary-700 focus:ring-primary-500 dark:focus:ring-primary-600 shadow-lg dark:shadow-primary-900/50 hover:shadow-xl';
  }
});
</script>

<template>
  <button :type="type" :class="[baseClasses, sizeClasses, variantClasses]" :disabled="loading">
    <Loader2 v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4" />
    <slot />
  </button>
</template>
