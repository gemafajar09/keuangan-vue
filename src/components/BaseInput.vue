<script setup lang="ts">
import { computed } from 'vue';
import { useFormErrors } from '@/composables/useForm';
import { CircleAlert } from 'lucide-vue-next';

const props = defineProps<{
  modelValue: string | number;
  label?: string;
  type?: string;
  placeholder?: string;
  error?: string;
  id?: string;
  icon?: any;
  name?: string;
}>();

const emit = defineEmits(['update:modelValue']);

// Auto-inject errors if inside a useForm context
const globalErrors = useFormErrors();

const errorMessage = computed(() => {
  if (props.error) return props.error;
  if (props.name && globalErrors.value[props.name]) return globalErrors.value[props.name];
  return '';
});
</script>

<template>
  <div class="w-full">
    <div class="relative group">
      <component 
        v-if="icon" 
        :is="icon" 
        :class="[
          'absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 pointer-events-none z-10 transition-colors duration-300',
          errorMessage ? 'text-red-500' : 'text-gray-500 dark:text-gray-400 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400'
        ]"
      />
      <input
        :id="id"
        :name="name"
        :type="type || 'text'"
        :value="modelValue"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :placeholder="placeholder || ' '"
        :class="[
          'peer w-full px-4 py-3.5 bg-white dark:bg-gray-800 border-2 rounded-xl shadow-sm placeholder-transparent focus:outline-none transition-all duration-300 text-gray-900 dark:text-white',
          icon ? 'pl-12' : 'pl-4',
          errorMessage 
            ? 'border-red-500/50 dark:border-red-500/50 text-red-900 dark:text-red-100 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
            : 'border-gray-200 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-gray-300 dark:hover:border-gray-600',
        ]"
      />
      <label 
        v-if="label"
        :for="id" 
        :class="[
          'absolute left-4 transition-all duration-300 pointer-events-none font-medium',
          icon ? 'left-12' : 'left-4',
          'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-placeholder-shown:text-gray-500 dark:peer-placeholder-shown:text-gray-400',
          'peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:bg-white dark:peer-focus:bg-gray-800 peer-focus:px-2 peer-focus:font-semibold',
          'top-0 -translate-y-1/2 text-xs bg-white dark:bg-gray-800 px-2',
          errorMessage ? 'text-red-500 peer-focus:text-red-500' : 'text-gray-500 dark:text-gray-400 peer-focus:text-blue-500 dark:peer-focus:text-blue-400'
        ]"
      >
        {{ label }}
      </label>
    </div>
    <p v-if="errorMessage" class="mt-2 text-sm text-red-500 flex items-center gap-1.5 animate-slide-down">
      <CircleAlert :size="16" />
      {{ errorMessage }}
    </p>
  </div>
</template>
