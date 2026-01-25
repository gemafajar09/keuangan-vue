<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useToast } from 'vue-toastification';
import { Mail, Lock, LogIn, Eye, EyeOff, Wallet, Loader2 } from 'lucide-vue-next';
import { z } from 'zod';
import { useForm } from '@/composables/useForm';
import BaseInput from '@/components/Base/BaseInput.vue';
import BaseCheckbox from '@/components/Base/BaseCheckbox.vue';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  remember: z.boolean()
});

const { data: form, validate } = useForm(loginSchema, {
  email: '',
  password: '',
  remember: false
});

const errorMsg = ref('');
const loading = ref(false);
const showPassword = ref(false);

async function handleLogin() {
  errorMsg.value = '';
  loading.value = true;

  const isValid = validate();

  if (!isValid) {
    loading.value = false;
    toast.warning('Mohon periksa kembali inputan Anda', { timeout: 3000 });
    return;
  }

  try {
    const res = await authStore.login(form.value);
    const successMessage = res.data?.message || 'Login berhasil! Selamat datang kembali.';

    toast.success(successMessage, {
      timeout: 2000
    });

    setTimeout(() => {
      router.push('/');
    }, 500);
  } catch (error: any) {
    const message = error.response?.data?.message || 'Login gagal. Periksa email dan password Anda.';
    errorMsg.value = message;
    toast.error(message, {
      timeout: 4000
    });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
    <div class="w-full max-w-md">
      
      <div class="text-center mb-8 animate-slide-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 shadow-lg mb-4">
          <Wallet :size="32" class="text-white" />
        </div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h1>
        <p class="text-gray-600 dark:text-gray-400">Sign in to continue to FinApp</p>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 animate-slide-up transition-colors duration-300" style="animation-delay: 100ms">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <BaseInput
              label="Email Address"
              name="email"
              v-model="form.email"
              placeholder="you@example.com"
              :icon="Mail"
            />
          </div>

          <div>
            <div class="relative">
              <BaseInput
                label="Password"
                name="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                :icon="Lock"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors z-10"
              >
                <Eye v-if="!showPassword" :size="20" />
                <EyeOff v-else :size="20" />
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <BaseCheckbox
              v-model="form.remember"
              label="Remember me"
            />
            <a href="#" class="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogIn v-if="!loading" :size="20" />
            <Loader2 v-else class="animate-spin h-5 w-5 text-white" />
            <span>{{ loading ? 'Signing in...' : 'Sign In' }}</span>
          </button>
        </form>

        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-4 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">Don't have an account?</span>
          </div>
        </div>

        <div class="text-center">
          <router-link 
            to="/register" 
            class="inline-flex items-center justify-center w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300"
          >
            Create New Account
          </router-link>
        </div>
      </div>

      <p class="text-center text-sm text-gray-500 mt-8">
        © 2024 FinApp. All rights reserved.
      </p>
    </div>
  </div>
</template>
