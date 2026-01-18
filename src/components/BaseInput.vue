<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number;
  label?: string;
  type?: string;
  placeholder?: string;
  error?: string;
  id?: string;
  icon?: any;
}>();

const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <div class="w-full">
    <div class="relative group">
      <component 
        v-if="icon" 
        :is="icon" 
        :class="[
          'absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 pointer-events-none z-10 transition-colors duration-300',
          error ? 'text-danger' : 'text-gray-500 group-focus-within:text-accent'
        ]"
      />
      <input
        :id="id"
        :type="type || 'text'"
        :value="modelValue"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :placeholder="placeholder || ' '"
        :class="[
          'peer w-full px-4 py-3.5 bg-surface-light border-2 rounded-xl shadow-sm placeholder-transparent focus:outline-none transition-all duration-300',
          icon ? 'pl-12' : 'pl-4',
          error 
            ? 'border-danger/50 text-red-100 focus:border-danger focus:ring-2 focus:ring-danger/20 focus:shadow-glow-danger' 
            : 'border-surface-light text-gray-100 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:shadow-glow hover:border-gray-600',
        ]"
      />
      <label 
        v-if="label"
        :for="id" 
        :class="[
          'absolute left-4 transition-all duration-300 pointer-events-none font-medium',
          icon ? 'left-12' : 'left-4',
          'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal',
          'peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:bg-surface-light peer-focus:px-2 peer-focus:font-semibold',
          'top-0 -translate-y-1/2 text-xs bg-surface-light px-2',
          error ? 'text-danger peer-focus:text-danger' : 'text-gray-400 peer-focus:text-accent'
        ]"
      >
        {{ label }}
      </label>
    </div>
    <p v-if="error" class="mt-2 text-sm text-danger flex items-center gap-1.5 animate-slide-down">
      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
      </svg>
      {{ error }}
    </p>
  </div>
</template>
