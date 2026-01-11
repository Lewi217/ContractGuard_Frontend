export interface UserResponse {
    id: string;
    email: string;
    fullName: string;
    role: string;
}

export interface OrganizationResponse {
    id: string;
    name: string;
    slug: string;
    description?: string;
    plan: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: UserResponse;
    organization: OrganizationResponse;
    token: string;
    refreshToken: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName: string;
    organizationName: string;
    organizationSlug: string;
}

export interface RegisterResponse {
    user: UserResponse;
    organization: OrganizationResponse;
}

export interface RefreshTokenRequest {
    refreshToken: string;
}

export interface RefreshTokenResponse {
    token: string;
    refreshToken: string;
}

export interface ApiError {
    message: string;
    status?: number;
    errors?: Record<string, string[]>;
}
