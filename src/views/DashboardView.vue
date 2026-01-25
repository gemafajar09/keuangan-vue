<script setup lang="ts">
import { ref, onMounted } from 'vue';
// import { financeApi } from '@/api/finance';
import type { Summary } from '@/types/Summary';
import { TrendingUp, TrendingDown, CreditCard, Wallet, ArrowUpRight, ArrowDownRight, Calendar, Activity } from 'lucide-vue-next';

const loading = ref(true);
const summary = ref<Summary>({
  total_income: 0,
  total_expense: 0,
  active_installments: 0,
  balance: 0
});

onMounted(async () => {
  try {
    // In a real app, un-comment this
    // const { data } = await financeApi.getSummary();
    // summary.value = data;
    
    // Mock data for demonstration
    setTimeout(() => {
      summary.value = {
        total_income: 15000000,
        total_expense: 8500000,
        active_installments: 2,
        balance: 6500000
      };
      loading.value = false;
    }, 500);
  } catch (error) {
    console.error('Failed to load summary', error);
    loading.value = false;
  }
});

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(value);
};

const stats = [
  {
    title: 'Pemasukan Bulan Ini',
    value: () => summary.value.total_income,
    icon: TrendingUp,
    gradient: 'from-green-500 to-emerald-600',
    bgGradient: 'bg-gradient-success',
    iconBg: 'bg-green-500/20',
    iconColor: 'text-green-400',
    trend: '+12.5%',
    trendIcon: ArrowUpRight,
    trendColor: 'text-green-400'
  },
  {
    title: 'Pengeluaran Bulan Ini',
    value: () => summary.value.total_expense,
    icon: TrendingDown,
    gradient: 'from-red-500 to-rose-600',
    bgGradient: 'bg-gradient-danger',
    iconBg: 'bg-red-500/20',
    iconColor: 'text-red-400',
    trend: '-8.2%',
    trendIcon: ArrowDownRight,
    trendColor: 'text-red-400'
  },
  {
    title: 'Total Cicilan Aktif',
    value: () => summary.value.active_installments,
    icon: CreditCard,
    gradient: 'from-yellow-500 to-orange-600',
    bgGradient: 'bg-gradient-warning',
    iconBg: 'bg-yellow-500/20',
    iconColor: 'text-yellow-400',
    isCount: true
  },
  {
    title: 'Sisa Saldo',
    value: () => summary.value.balance,
    icon: Wallet,
    gradient: 'from-blue-500 to-cyan-600',
    bgGradient: 'bg-gradient-info',
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400',
    trend: '+5.3%',
    trendIcon: ArrowUpRight,
    trendColor: 'text-blue-400'
  }
];
</script>

<template>
  <div class="space-y-6 md:space-y-8 animate-fade-in px-2 md:px-0">
    <!-- Welcome Banner with Dark Mode Support -->
    <div class="relative overflow-hidden rounded-2xl md:rounded-3xl bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 dark:from-blue-800 dark:via-blue-900 dark:to-indigo-950 border border-blue-500/20 dark:border-blue-400/10 shadow-2xl dark:shadow-blue-900/50 p-6 md:p-10 transition-all duration-500 hover:shadow-blue-500/20 dark:hover:shadow-blue-800/40">
      <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
        <div>
          <h1 class="text-3xl md:text-5xl font-bold text-white drop-shadow-lg animate-slide-up">
            Dashboard
          </h1>
          <p class="mt-2 text-sm md:text-base text-blue-100 dark:text-blue-200 max-w-lg mb-2 md:mb-4 animate-slide-up leading-relaxed" style="animation-delay: 100ms">
            Selamat datang kembali! Berikut adalah ringkasan finansial Anda untuk bulan ini.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-2 md:gap-3 animate-slide-up w-full md:w-auto" style="animation-delay: 200ms">
          <div class="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-md text-xs md:text-sm text-white font-medium flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500 animate-pulse"></div>
            Online
          </div>
          <div class="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-md">
            <Calendar :size="14" class="text-blue-200 dark:text-blue-300" />
            <p class="text-xs md:text-sm text-blue-100 dark:text-blue-200 font-medium">{{ new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) }}</p>
          </div>
        </div>
      </div>

      <!-- Decorative background elements -->
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full blur-3xl"></div>
    </div>
    
    <!-- Stats Grid with Dark Mode Support -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <div
        v-for="(stat, index) in stats"
        :key="index"
        class="group relative overflow-hidden rounded-2xl border bg-white dark:bg-dark-800 shadow-lg dark:shadow-dark-900/50 hover:shadow-xl dark:hover:shadow-dark-900/70 p-6 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
        :class="[
          stat.title === 'Pemasukan Bulan Ini' ? 'border-green-200 dark:border-green-800 hover:border-green-300 dark:hover:border-green-700' :
          stat.title === 'Pengeluaran Bulan Ini' ? 'border-red-200 dark:border-red-800 hover:border-red-300 dark:hover:border-red-700' :
          stat.title === 'Total Cicilan Aktif' ? 'border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700' :
          'border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-700'
        ]"
        :style="{ animationDelay: `${index * 150}ms` }"
      >
        <!-- Gradient Overlay -->
        <div :class="[
          'absolute inset-0 opacity-0 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity duration-500',
          stat.title === 'Pemasukan Bulan Ini' ? 'bg-linear-to-br from-green-400 to-emerald-500' :
          stat.title === 'Pengeluaran Bulan Ini' ? 'bg-linear-to-br from-red-400 to-rose-500' :
          stat.title === 'Total Cicilan Aktif' ? 'bg-linear-to-br from-amber-400 to-orange-500' :
          'bg-linear-to-br from-blue-400 to-cyan-500'
        ]"></div>

        <div class="relative z-10">
          <div class="flex items-center justify-between mb-6">
            <div :class="[
              'p-3.5 rounded-2xl transition-transform duration-500 group-hover:rotate-6 shadow-md dark:shadow-lg',
              stat.title === 'Pemasukan Bulan Ini' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
              stat.title === 'Pengeluaran Bulan Ini' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
              stat.title === 'Total Cicilan Aktif' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
              'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
            ]">
              <component :is="stat.icon" :size="26" />
            </div>
            <div v-if="stat.trend" :class="[
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-bold text-xs',
              stat.trendColor === 'text-green-400' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400' :
              stat.trendColor === 'text-red-400' ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400' :
              'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400'
            ]">
              <component :is="stat.trendIcon" :size="14" />
              <span>{{ stat.trend }}</span>
            </div>
          </div>

          <div class="space-y-1">
            <p class="text-xs md:text-sm font-semibold text-gray-600 dark:text-gray-400 tracking-wide uppercase">{{ stat.title }}</p>
            <div v-if="!loading" class="flex items-baseline gap-2">
              <p class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight group-hover:scale-105 transition-transform duration-300 origin-left">
                {{ stat.isCount ? stat.value() : formatCurrency(stat.value()) }}
              </p>
            </div>
            <div v-else class="h-9 w-32 bg-gray-200 dark:bg-dark-700 animate-pulse rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
      <!-- Chart Section -->
      <div class="lg:col-span-2 space-y-6 animate-slide-up" style="animation-delay: 400ms">
        <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 p-6 min-h-75 md:min-h-100 transition-colors duration-300">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-dark-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Activity :size="20" class="text-blue-600 dark:text-blue-400" />
              Overview Keuangan
            </h3>
            <div class="flex items-center gap-2">
              <button class="px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                Bulanan
              </button>
              <button class="px-3 py-1.5 text-xs font-medium rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors">
                Tahunan
              </button>
            </div>
          </div>

          <!-- Chart -->
          <div class="flex items-end justify-between h-64 mt-8 px-2 gap-2 md:gap-4">
            <div v-for="n in 12" :key="n" class="w-full bg-gray-100 dark:bg-dark-700 rounded-t-lg relative group transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 flex flex-col justify-end">
              <div
                class="w-full rounded-t-lg bg-linear-to-t from-blue-500 to-blue-400 dark:from-blue-600 dark:to-blue-500 group-hover:from-blue-600 group-hover:to-blue-500 dark:group-hover:from-blue-500 dark:group-hover:to-blue-400 transition-all duration-500 relative"
                :style="{ height: `${Math.random() * 60 + 20}%` }"
              >
                <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 dark:bg-dark-950 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-700 dark:border-dark-600 pointer-events-none mb-2 z-10 shadow-lg">
                  Rp {{ Math.floor(Math.random() * 10000) }}k
                </div>
              </div>
            </div>
          </div>
          <div class="flex justify-between mt-4 px-2 text-[10px] md:text-xs text-gray-600 dark:text-gray-400 font-semibold uppercase tracking-wider">
            <span v-for="m in ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']" :key="m">{{ m }}</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions & Recent -->
      <div class="space-y-6 animate-slide-up" style="animation-delay: 500ms">
        <!-- Quick Actions -->
        <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 p-6 transition-colors duration-300">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 pb-4 border-b border-gray-200 dark:border-dark-700">Aksi Cepat</h3>
          <div class="grid grid-cols-2 gap-4">
            <button class="flex flex-col items-center justify-center p-5 rounded-xl bg-gray-50 dark:bg-dark-700 border-2 border-gray-200 dark:border-dark-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300 group hover:shadow-md hover:-translate-y-1">
              <div class="p-3.5 rounded-xl bg-white dark:bg-dark-800 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 mb-3 transition-colors shadow-sm border border-gray-200 dark:border-dark-600 group-hover:border-green-300 dark:group-hover:border-green-700">
                <TrendingUp :size="24" class="text-gray-600 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
              </div>
              <span class="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">Pemasukan</span>
            </button>

            <button class="flex flex-col items-center justify-center p-5 rounded-xl bg-gray-50 dark:bg-dark-700 border-2 border-gray-200 dark:border-dark-600 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-700 transition-all duration-300 group hover:shadow-md hover:-translate-y-1">
              <div class="p-3.5 rounded-xl bg-white dark:bg-dark-800 group-hover:bg-red-100 dark:group-hover:bg-red-900/30 mb-3 transition-colors shadow-sm border border-gray-200 dark:border-dark-600 group-hover:border-red-300 dark:group-hover:border-red-700">
                <TrendingDown :size="24" class="text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" />
              </div>
              <span class="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">Pengeluaran</span>
            </button>

            <button class="flex flex-col items-center justify-center p-5 rounded-xl bg-gray-50 dark:bg-dark-700 border-2 border-gray-200 dark:border-dark-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300 group hover:shadow-md hover:-translate-y-1">
              <div class="p-3.5 rounded-xl bg-white dark:bg-dark-800 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/30 mb-3 transition-colors shadow-sm border border-gray-200 dark:border-dark-600 group-hover:border-amber-300 dark:group-hover:border-amber-700">
                <CreditCard :size="24" class="text-gray-600 dark:text-gray-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors" />
              </div>
              <span class="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">Cicilan</span>
            </button>

            <button class="flex flex-col items-center justify-center p-5 rounded-xl bg-gray-50 dark:bg-dark-700 border-2 border-gray-200 dark:border-dark-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 group hover:shadow-md hover:-translate-y-1">
              <div class="p-3.5 rounded-xl bg-white dark:bg-dark-800 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 mb-3 transition-colors shadow-sm border border-gray-200 dark:border-dark-600 group-hover:border-blue-300 dark:group-hover:border-blue-700">
                <Wallet :size="24" class="text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
              </div>
              <span class="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">Laporan</span>
            </button>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-lg dark:shadow-dark-900/50 border border-gray-200 dark:border-dark-700 p-6 max-h-87.5 overflow-y-auto transition-colors duration-300">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 pb-4 border-b border-gray-200 dark:border-dark-700">Aktivitas Terbaru</h3>
          <div class="space-y-3">
            <div class="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 hover:bg-green-50 dark:hover:bg-green-900/10 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300 cursor-pointer group">
              <div class="flex items-center space-x-4">
                <div class="p-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 group-hover:bg-green-200 dark:group-hover:bg-green-900/40 transition-all duration-300 shadow-sm">
                  <TrendingUp :size="20" />
                </div>
                <div>
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Salary Payment</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">2 hours ago</p>
                </div>
              </div>
              <span class="text-sm font-bold text-green-600 dark:text-green-400">+Rp 5,000k</span>
            </div>

            <div class="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-300 dark:hover:border-red-700 transition-all duration-300 cursor-pointer group">
              <div class="flex items-center space-x-4">
                <div class="p-3 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 group-hover:bg-red-200 dark:group-hover:bg-red-900/40 transition-all duration-300 shadow-sm">
                  <TrendingDown :size="20" />
                </div>
                <div>
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Grocery Shopping</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">5 hours ago</p>
                </div>
              </div>
              <span class="text-sm font-bold text-red-600 dark:text-red-400">-Rp 250k</span>
            </div>

            <div class="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 hover:bg-amber-50 dark:hover:bg-amber-900/10 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300 cursor-pointer group">
              <div class="flex items-center space-x-4">
                <div class="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/40 transition-all duration-300 shadow-sm">
                  <CreditCard :size="20" />
                </div>
                <div>
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Cicilan Laptop</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">1 day ago</p>
                </div>
              </div>
              <span class="text-sm font-bold text-amber-600 dark:text-amber-400">-Rp 1,500k</span>
            </div>

            <div class="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-700 border border-gray-200 dark:border-dark-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 cursor-pointer group">
              <div class="flex items-center space-x-4">
                <div class="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/40 transition-all duration-300 shadow-sm">
                  <Wallet :size="20" />
                </div>
                <div>
                  <p class="text-sm font-bold text-gray-900 dark:text-white">Top Up E-Wallet</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">2 days ago</p>
                </div>
              </div>
              <span class="text-sm font-bold text-blue-600 dark:text-blue-400">-Rp 200k</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
