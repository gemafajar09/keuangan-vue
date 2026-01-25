<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useDarkMode } from '@/composables/useDarkMode';
import { Menu, User, Settings, LogOut, Moon, Sun, ChevronDown } from 'lucide-vue-next';

defineProps<{
  isSidebarOpen: boolean;
}>();

const emit = defineEmits<{
  toggleSidebar: [];
}>();

const authStore = useAuthStore();
const router = useRouter();
const isUserMenuOpen = ref(false);
const { isDarkMode, toggleDarkMode } = useDarkMode();

async function handleLogout() {
  await authStore.logout();
  router.push('/login');
}

function closeUserMenu() {
  isUserMenuOpen.value = false;
}

function handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement;
  if (!target.closest('.user-dropdown')) {
    closeUserMenu();
  }
}



onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 h-16 flex items-center justify-between px-4 lg:px-6 z-[100] transition-colors duration-300">
    <button 
      @click="emit('toggleSidebar')"
      class="lg:hidden text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none transition-all duration-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl"
    >
      <Menu :size="24" />
    </button>

    <div class="text-lg lg:text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
      {{ $route.name ? String($route.name).charAt(0).toUpperCase() + String($route.name).slice(1) : 'Dashboard' }}
    </div>
    
    <div class="flex items-center space-x-3 lg:space-x-4">
      <div class="relative user-dropdown z-[200]">
        <button
          @click.stop="isUserMenuOpen = !isUserMenuOpen"
          class="flex items-center gap-3 px-3 lg:px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all group"
        >
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            {{ authStore.user?.name?.charAt(0).toUpperCase() || 'U' }}
          </div>
          <div class="hidden sm:block text-left">
            <p class="text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
              {{ authStore.user?.name || 'User' }}
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400 leading-tight">
              {{ authStore.user?.email || '' }}
            </p>
          </div>
          <ChevronDown :size="16" class="text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all" :class="{ 'rotate-180': isUserMenuOpen }" />
        </button>

        <transition
          enter-active-class="transition ease-out duration-200"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition ease-in duration-150"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <div
            v-if="isUserMenuOpen"
            @click.stop
            class="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-[999] transition-colors duration-300"
          >
            <div class="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <p class="text-sm font-bold text-gray-900 dark:text-white">{{ authStore.user?.name || 'User' }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ authStore.user?.email || '' }}</p>
            </div>

            <div class="py-2">
              <router-link
                to="#"
                @click="closeUserMenu"
                class="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
              >
                <User :size="18" class="text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                <span class="text-sm font-medium">Profile</span>
              </router-link>

              <router-link
                to="/settings"
                @click="closeUserMenu"
                class="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
              >
                <Settings :size="18" class="text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                <span class="text-sm font-medium">Settings</span>
              </router-link>

              <button
                @click="toggleDarkMode"
                class="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
              >
                <div class="flex items-center gap-3">
                  <Moon v-if="!isDarkMode" :size="18" class="text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  <Sun v-else :size="18" class="text-gray-400 dark:text-gray-500 group-hover:text-amber-500" />
                  <span class="text-sm font-medium">Dark Mode</span>
                </div>
                <div class="relative inline-flex items-center">
                  <input
                    type="checkbox"
                    v-model="isDarkMode"
                    class="sr-only peer"
                  />
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </div>
              </button>
            </div>

            <div class="border-t border-gray-100 dark:border-gray-700 pt-2">
              <button
                @click="handleLogout"
                class="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
              >
                <LogOut :size="18" class="text-red-500 dark:text-red-400 group-hover:text-red-600 dark:group-hover:text-red-300" />
                <span class="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>
