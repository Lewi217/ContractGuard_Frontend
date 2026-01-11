'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth-api';
import {
    LoginRequest,
    RegisterRequest,
    UserResponse,
    OrganizationResponse,
    ApiError,
} from '@/lib/types/auth.types';

interface AuthContextType {
    user: UserResponse | null;
    organization: OrganizationResponse | null;
    isLoading: boolean;
    error: string | null;
    login: (data: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserResponse | null>(null);
    const [organization, setOrganization] = useState<OrganizationResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const initAuth = () => {
            const token = localStorage.getItem('accessToken');
            const storedUser = localStorage.getItem('user');
            const storedOrg = localStorage.getItem('organization');

            if (token && storedUser && storedOrg) {
                setUser(JSON.parse(storedUser));
                setOrganization(JSON.parse(storedOrg));
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = async (data: LoginRequest) => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await authApi.login(data);

            localStorage.setItem('accessToken', response.token);
            localStorage.setItem('refreshToken', response.refreshToken);
            localStorage.setItem('user', JSON.stringify(response.user));
            localStorage.setItem('organization', JSON.stringify(response.organization));

            setUser(response.user);
            setOrganization(response.organization);

            router.push('/dashboard');
        } catch (err) {
            const apiError = err as ApiError;
            setError(apiError.message || 'Login failed. Please try again.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (data: RegisterRequest) => {
        try {
            setIsLoading(true);
            setError(null);
            const response = await authApi.register(data);

            const loginData: LoginRequest = {
                email: data.email,
                password: data.password,
            };
            await login(loginData);
        } catch (err) {
            const apiError = err as ApiError;
            setError(apiError.message || 'Registration failed. Please try again.');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        localStorage.removeItem('organization');

        setUser(null);
        setOrganization(null);
        router.push('/login');
    };

    const clearError = () => {
        setError(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                organization,
                isLoading,
                error,
                login,
                register,
                logout,
                clearError,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
