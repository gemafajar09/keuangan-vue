<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import BaseButton from '@/components/BaseButton.vue';
import BaseInput from '@/components/BaseInput.vue';
import { User, Mail, Lock, UserPlus } from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
});

const errorMsg = ref('');
const fieldErrors = ref<any>({});

const handleRegister = async () => {
  errorMsg.value = '';
  fieldErrors.value = {};
  
  if (form.value.password !== form.value.password_confirmation) {
    errorMsg.value = 'Passwords do not match.';
    return;
  }

  try {
    await authStore.register(form.value);
    router.push('/');
  } catch (err: any) {
    if (err.response && err.response.data) {
      if (err.response.data.errors) {
        fieldErrors.value = err.response.data.errors;
      } else if (err.response.data.message) {
        errorMsg.value = err.response.data.message;
      }
    } else {
      errorMsg.value = 'Registration failed. Please try again.';
    }
  }
};
</script>

<template>
  <AuthLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div class="flex justify-center mb-4">
          <div class="w-16 h-16 bg-gradient-purple rounded-2xl flex items-center justify-center shadow-glow-lg ring-2 ring-accent/20">
            <UserPlus :size="32" class="text-white" />
          </div>
        </div>
        <h2 class="text-4xl font-bold text-gray-50">
          Create Account
        </h2>
        <p class="mt-2 text-sm text-gray-400">
          Join us and start managing your finances
        </p>
      </div>

      <!-- Form Card -->
      <div class="bg-surface-light/90 backdrop-blur-2xl py-8 px-6 shadow-elegant-lg rounded-2xl border border-white/10">
        <div v-if="errorMsg" class="mb-6 bg-danger/10 border border-danger/30 text-danger-light px-4 py-3.5 rounded-xl backdrop-blur-sm animate-slide-down flex items-center gap-2">
          <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
          </svg>
          <span class="block sm:inline font-medium">{{ errorMsg }}</span>
        </div>

        <form class="space-y-6" @submit.prevent="handleRegister">
          <BaseInput 
            id="name"
            label="Full Name"
            v-model="form.name"
            type="text"
            placeholder="John Doe"
            :icon="User"
            :error="fieldErrors.name ? fieldErrors.name[0] : ''"
          />

          <BaseInput 
            id="email"
            label="Email address"
            v-model="form.email"
            type="email"
            placeholder="you@example.com"
            :icon="Mail"
            :error="fieldErrors.email ? fieldErrors.email[0] : ''"
          />
          
          <BaseInput 
            id="password"
            label="Password"
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            :icon="Lock"
            :error="fieldErrors.password ? fieldErrors.password[0] : ''"
          />

          <BaseInput 
            id="password_confirmation"
            label="Confirm Password"
            v-model="form.password_confirmation"
            type="password"
            placeholder="••••••••"
            :icon="Lock"
          />

          <div class="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              class="h-4 w-4 rounded border-gray-600 bg-surface text-accent focus:ring-accent focus:ring-offset-surface"
            />
            <label for="terms" class="ml-2 block text-sm text-gray-300 font-medium">
              I agree to the <a href="#" class="text-accent hover:text-accent-light">Terms and Conditions</a>
            </label>
          </div>

          <div>
            <BaseButton 
              type="submit" 
              variant="gradient"
              class="w-full flex justify-center" 
              :loading="authStore.loading"
            >
              Create Account
            </BaseButton>
          </div>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-700"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-surface-light text-gray-400 font-medium">Already have an account?</span>
            </div>
          </div>

          <div class="mt-6 text-center">
            <router-link 
              to="/login" 
              class="font-semibold text-accent hover:text-accent-light transition-colors"
            >
              Sign in instead
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </AuthLayout>
</template>
