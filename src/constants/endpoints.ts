export const ENDPOINTS = {
    AUTH: {
        AUTH_LOGIN: '/auth/login',
        AUTH_REGISTER: '/auth/register',
        AUTH_LOGOUT: '/auth/logout',
        AUTH_REFRESH: '/auth/refresh',
        AUTH_UPLOAD: '/auth/upload',
        AUTH_ME: '/auth/me',
    },
    REPORT: {
        REPORT_INSTALLMENTS: '/installments',
    },
    INSTALLMENT: {
        INSTALLMENT: '/installments',
        INSTALLMENT_PAY: '/installments/:id/pay',
    },
    INCOME: {
        INCOME: '/incomes',
        INCOME_STORE: '/incomes',
    },
    EXPENSE: {
        EXPENSES: '/expenses',
        EXPENSES_STORE: '/expenses',
    },
    FAMILY: {
        FAMILIES: '/families',
        FAMILY_JOIN: '/families/join',
    },
    TRANSACTION: {
        TRANSACTION: '/transactions',
        TRANSACTION_DELETE: '/transactions/:id',
    },
    ACCOUNT: {
        ACCOUNT: '/accounts',
        ACCOUNT_DELETE: '/accounts/:id',
        ACCOUNT_UPDATE: '/accounts/:id',
        ACCOUNT_STORE: '/accounts',
        ACCOUNT_DETAIL: '/accounts/:id',
    },
};
