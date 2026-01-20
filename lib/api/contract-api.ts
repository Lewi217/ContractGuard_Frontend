import apiClient from '../api-client';
import {
    ContractResponse,
    CreateContractRequest,
    UpdateContractRequest,
    PaginatedResponse,
    ContractStatus,
} from '../types/contract.types';

export const contractApi = {
    async createContract(data: CreateContractRequest): Promise<ContractResponse> {
        const response = await apiClient.post<ContractResponse>('/api/v1/contracts', data);
        return response.data;
    },

    async getContract(contractId: string): Promise<ContractResponse> {
        const response = await apiClient.get<ContractResponse>(`/api/v1/contracts/${contractId}`);
        return response.data;
    },

    async getContractsByOrganization(organizationId: string): Promise<ContractResponse[]> {
        const response = await apiClient.get<ContractResponse[]>(
            `/api/v1/contracts/organization/${organizationId}`
        );
        return response.data;
    },

    async getContractsPaginated(
        organizationId: string,
        page: number = 0,
        size: number = 10
    ): Promise<PaginatedResponse<ContractResponse>> {
        const response = await apiClient.get<PaginatedResponse<ContractResponse>>(
            '/api/v1/contracts',
            {
                params: { organizationId, page, size },
            }
        );
        return response.data;
    },

    async getContractsByStatus(
        organizationId: string,
        status: ContractStatus
    ): Promise<ContractResponse[]> {
        const response = await apiClient.get<ContractResponse[]>(
            `/api/v1/contracts/status/${status}`,
            {
                params: { organizationId },
            }
        );
        return response.data;
    },

    async searchContracts(organizationId: string, searchTerm: string): Promise<ContractResponse[]> {
        const response = await apiClient.get<ContractResponse[]>('/api/v1/contracts/search', {
            params: { organizationId, searchTerm },
        });
        return response.data;
    },

    async updateContract(
        contractId: string,
        data: UpdateContractRequest
    ): Promise<ContractResponse> {
        const response = await apiClient.put<ContractResponse>(
            `/api/v1/contracts/${contractId}`,
            data
        );
        return response.data;
    },

    async deleteContract(contractId: string): Promise<void> {
        await apiClient.delete(`/api/v1/contracts/${contractId}`);
    },

    async publishContract(contractId: string): Promise<ContractResponse> {
        const response = await apiClient.post<ContractResponse>(
            `/api/v1/contracts/${contractId}/publish`
        );
        return response.data;
    },

    async deprecateContract(contractId: string): Promise<ContractResponse> {
        const response = await apiClient.post<ContractResponse>(
            `/api/v1/contracts/${contractId}/deprecate`
        );
        return response.data;
    },

    async retireContract(contractId: string): Promise<ContractResponse> {
        const response = await apiClient.post<ContractResponse>(
            `/api/v1/contracts/${contractId}/retire`
        );
        return response.data;
    },
};
