export enum ContractStatus {
    DRAFT = 'DRAFT',
    ACTIVE = 'ACTIVE',
    DEPRECATED = 'DEPRECATED',
    RETIRED = 'RETIRED',
}

export interface ContractResponse {
    id: string;
    name: string;
    version: string;
    status: ContractStatus;
    organizationId: string;
    basePath: string;
    openapiSpec: any;
    blobStorageUrl?: string;
    tags: string[];
    createdAt: string;
    updatedAt: string;
    deprecatedAt?: string;
    retiredAt?: string;
}

export interface CreateContractRequest {
    name: string;
    version: string;
    organizationId: string;
    basePath: string;
    openapiUrl: string;
    description?: string;
    tags?: string[];
}

export interface UpdateContractRequest {
    name: string;
    version: string;
    basePath: string;
    openapiUrl: string;
    description?: string;
    tags?: string[];
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface ContractFilters {
    status?: ContractStatus;
    searchTerm?: string;
    page?: number;
    size?: number;
}
