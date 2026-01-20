'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { contractApi } from '@/lib/api/contract-api';
import {
    ContractResponse,
    ContractStatus,
} from '@/lib/types/contract.types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ContractCard } from '@/components/contracts/contract-card';
import { CreateContractModal } from '@/components/contracts/create-contract-modal';

export default function ContractsPage() {
    const { user, organization, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [contracts, setContracts] = useState<ContractResponse[]>([]);
    const [filteredContracts, setFilteredContracts] = useState<ContractResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('ALL');
    const [showCreateModal, setShowCreateModal] = useState(false);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (organization) {
            loadContracts();
        }
    }, [organization]);

    useEffect(() => {
        applyFilters();
    }, [contracts, searchTerm, statusFilter]);

    const loadContracts = async () => {
        if (!organization) return;

        try {
            setIsLoading(true);
            setError(null);
            const data = await contractApi.getContractsByOrganization(organization.id);
            setContracts(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load contracts');
        } finally {
            setIsLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...contracts];

        if (searchTerm.trim()) {
            filtered = filtered.filter(contract =>
                contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contract.basePath.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(contract => contract.status === statusFilter);
        }

        setFilteredContracts(filtered);
    };

    if (authLoading || !user || !organization) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold gradient-text mb-2">API Contracts</h1>
                        <p className="text-foreground/60">
                            Manage and monitor your API contracts
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        onClick={() => setShowCreateModal(true)}
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Contract
                    </Button>
                </div>

                <div className="glass rounded-lg p-6 mb-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <Input
                                placeholder="Search contracts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                icon={
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                }
                            />
                        </div>
                        <div className="sm:w-48">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full rounded-lg border bg-[rgba(10,10,20,0.6)] border-white/12 px-4 py-2.5 text-foreground transition-all duration-200 focus:bg-[rgba(15,15,25,0.8)] focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                            >
                                <option value="ALL">All Statuses</option>
                                <option value={ContractStatus.DRAFT}>Draft</option>
                                <option value={ContractStatus.ACTIVE}>Active</option>
                                <option value={ContractStatus.DEPRECATED}>Deprecated</option>
                                <option value={ContractStatus.RETIRED}>Retired</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4 text-sm text-foreground/60">
                        <span>{filteredContracts.length} contract{filteredContracts.length !== 1 ? 's' : ''}</span>
                    </div>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="glass rounded-lg p-5 animate-pulse">
                                <div className="h-6 bg-white/10 rounded mb-2" />
                                <div className="h-4 bg-white/10 rounded w-1/2 mb-4" />
                                <div className="h-4 bg-white/10 rounded w-3/4" />
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="glass rounded-lg p-8 text-center">
                        <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-foreground/70">{error}</p>
                        <Button onClick={loadContracts} variant="primary" className="mt-4">
                            Try Again
                        </Button>
                    </div>
                ) : filteredContracts.length === 0 ? (
                    <div className="glass rounded-lg p-12 text-center">
                        <svg className="w-16 h-16 text-indigo-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                            {contracts.length === 0 ? 'No contracts yet' : 'No contracts found'}
                        </h3>
                        <p className="text-foreground/60 mb-6">
                            {contracts.length === 0
                                ? 'Get started by creating your first API contract'
                                : 'Try adjusting your search or filters'}
                        </p>
                        {contracts.length === 0 && (
                            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                                Create Your First Contract
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredContracts.map(contract => (
                            <ContractCard
                                key={contract.id}
                                contract={contract}
                                onUpdate={loadContracts}
                            />
                        ))}
                    </div>
                )}
            </div>

            <CreateContractModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onSuccess={loadContracts}
            />
        </div>
    );
}
