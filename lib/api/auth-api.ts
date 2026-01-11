import apiClient from '../api-client';
import {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    RefreshTokenRequest,
    RefreshTokenResponse,
} from '../types/auth.types';

export const authApi = {
    async register(data: RegisterRequest): Promise<RegisterResponse> {
        const response = await apiClient.post<RegisterResponse>('/api/v1/auth/register', data);
        return response.data;
    },

    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>('/api/v1/auth/login', data);
        return response.data;
    },

    async refreshToken(data: RefreshTokenRequest): Promise<RefreshTokenResponse> {
        const response = await apiClient.post<RefreshTokenResponse>('/api/v1/auth/refresh', data);
        return response.data;
    },

    async validateToken(): Promise<boolean> {
        const response = await apiClient.get<boolean>('/api/v1/auth/validate');
        return response.data;
    },
};
