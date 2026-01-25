import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/auth/LoginView.vue'),
            meta: { guest: true }
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('@/views/auth/RegisterView.vue'),
            meta: { guest: true }
        },
        {
            path: '/',
            component: () => import('@/layouts/MainLayout.vue'),
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    name: 'dashboard',
                    component: () => import('@/views/DashboardView.vue'),
                },
                {
                    path: 'income',
                    name: 'income',
                    component: () => import('@/views/IncomeView.vue'),
                },
                {
                    path: 'expense',
                    name: 'expense',
                    component: () => import('@/views/ExpenseView.vue'),
                },
                {
                    path: 'expense/create',
                    name: 'expense-create',
                    component: () => import('@/views/ExpenseCreateView.vue'),
                },
                {
                    path: 'installment',
                    name: 'installment',
                    component: () => import('@/views/InstallmentView.vue'),
                },
                {
                    path: 'reports',
                    name: 'reports',
                    component: () => import('@/views/ReportView.vue'),
                },
                {
                    path: 'settings',
                    component: () => import('@/views/SettingsView.vue'),
                },
                {
                    path: 'transactions/create',
                    name: 'transaction-create',
                    component: () => import('@/views/TransactionInputView.vue'),
                }
            ]
        }
    ]
});

router.beforeEach(async (to, _from, next) => {
    const authStore = useAuthStore();

    if (!authStore.user && to.meta.requiresAuth) {
        try {
            await authStore.fetchUser();
        } catch (e) {
            console.log(e);
        }
    }

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'login' });
    } else if (to.meta.guest && authStore.isAuthenticated) {
        next({ name: 'dashboard' });
    } else {
        next();
    }
});

export default router;
