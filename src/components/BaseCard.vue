<script setup lang="ts">
defineProps<{
  title?: string;
  variant?: 'default' | 'glass' | 'gradient';
  hoverable?: boolean;
}>();
</script>

<template>
  <div 
    :class="[
      'overflow-hidden rounded-2xl border transition-all duration-300',
      variant === 'glass' 
        ? 'bg-surface-light/60 backdrop-blur-xl border-white/10 shadow-elegant' 
        : variant === 'gradient'
        ? 'bg-gradient-to-br from-surface-light to-surface-dark border-white/5 shadow-elegant'
        : 'bg-surface-light border-white/5 shadow-elegant',
      hoverable ? 'hover:shadow-elegant-lg hover:scale-[1.01] hover:border-white/10 cursor-pointer' : ''
    ]"
  >
    <div v-if="title" class="px-6 py-4 border-b border-white/5 bg-surface-dark/30">
      <h3 class="text-lg font-bold text-gray-100">{{ title }}</h3>
    </div>
    <div class="p-6">
      <slot />
    </div>
  </div>
</template>
