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
      return 'border border-primary-600/20 text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:ring-primary-500 shadow-elegant hover:shadow-elegant-lg';
    case 'gradient':
      return 'border border-accent/20 text-white bg-gradient-purple hover:shadow-glow-lg focus:ring-accent shadow-elegant hover:shadow-glow';
    case 'secondary':
      return 'border border-surface-light text-gray-200 bg-surface hover:bg-surface-light focus:ring-accent shadow-md hover:shadow-lg';
    case 'danger':
      return 'border border-danger/20 text-white bg-gradient-danger hover:shadow-glow-danger focus:ring-danger shadow-elegant hover:shadow-elegant-lg';
    case 'success':
      return 'border border-success/20 text-white bg-gradient-success hover:shadow-glow-success focus:ring-success shadow-elegant hover:shadow-elegant-lg';
    default:
      return 'border border-primary-600/20 text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:ring-primary-500 shadow-elegant hover:shadow-elegant-lg';
  }
});
</script>

<template>
  <button :type="type" :class="[baseClasses, sizeClasses, variantClasses]" :disabled="loading">
    <Loader2 v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4" />
    <slot />
  </button>
</template>
