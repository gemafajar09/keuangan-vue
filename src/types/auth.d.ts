import type { User } from './User';

export interface LoginCredential {
    email: string;
    password: string;
    remember: boolean;
}

export interface RegisterCredential {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface AuthResponse {
    status: boolean;
    message: string;
    data?: {
        user: User;
        token?: string;
    };
}

export interface Errors {
    success: boolean;
    message: string;
    data: null;
}