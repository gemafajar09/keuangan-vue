<script setup lang="ts">
import { Check } from 'lucide-vue-next';

const props = defineProps<{
  modelValue: boolean;
  label?: string;
  name?: string;
  id?: string;
  error?: string;
  disabled?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const toggle = () => {
  if (!props.disabled) {
    emit('update:modelValue', !props.modelValue);
  }
};
</script>

<template>
  <div class="flex items-start">
    <div class="flex items-center h-5">
      <button
        type="button"
        :id="id"
        @click="toggle"
        :disabled="disabled"
        :class="[
          'relative flex items-center justify-center h-5 w-5 rounded border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
          modelValue
            ? 'bg-blue-600 border-blue-600 hover:bg-blue-700 hover:border-blue-700 text-white'
            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500',
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          error 
            ? 'border-red-500 focus:ring-red-500' 
            : 'focus:ring-blue-500 dark:focus:ring-offset-gray-900'
        ]"
      >
        <Check
          v-if="modelValue"
          :size="14"
          :stroke-width="3"
          class="transition-transform duration-200"
        />
      </button>
    </div>
    <div v-if="label || $slots.default" class="ml-3 text-sm">
      <label
        :for="id"
        @click="toggle"
        :class="[
          'font-medium transition-colors duration-200 select-none',
          disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-white',
          error ? 'text-red-500' : ''
        ]"
      >
        {{ label }}
        <slot />
      </label>
      <p v-if="error" class="mt-1 text-xs text-red-500">{{ error }}</p>
    </div>
  </div>
</template>
