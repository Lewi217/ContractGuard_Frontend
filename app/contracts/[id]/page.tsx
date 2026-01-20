'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { contractApi } from '@/lib/api/contract-api';
import { ContractResponse, ContractStatus } from '@/lib/types/contract.types';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/contracts/status-badge';
import { formatContractDate, parseOpenApiSpec } from '@/lib/utils/contract-utils';

export default function ContractDetailPage() {
    const { user, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const params = useParams();
    const contractId = params?.id as string;

    const [contract, setContract] = useState<ContractResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'overview' | 'spec' | 'metadata'>('overview');

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (contractId) {
            loadContract();
        }
    }, [contractId]);

    const loadContract = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await contractApi.getContract(contractId);
            setContract(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load contract');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePublish = async () => {
        if (!contract) return;
        try {
            await contractApi.publishContract(contract.id);
            await loadContract();
        } catch (err: any) {
            alert(err.message || 'Failed to publish contract');
        }
    };

    const handleDeprecate = async () => {
        if (!contract) return;
        try {
            await contractApi.deprecateContract(contract.id);
            await loadContract();
        } catch (err: any) {
            alert(err.message || 'Failed to deprecate contract');
        }
    };

    const handleRetire = async () => {
        if (!contract) return;
        try {
            await contractApi.retireContract(contract.id);
            await loadContract();
        } catch (err: any) {
            alert(err.message || 'Failed to retire contract');
        }
    };

    if (authLoading || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
            </div>
        );
    }

    if (error || !contract) {
        return (
            <div className="min-h-screen p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="glass rounded-lg p-12 text-center">
                        <svg className="w-16 h-16 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Contract Not Found</h3>
                        <p className="text-foreground/60 mb-6">{error}</p>
                        <Link href="/contracts">
                            <Button variant="primary">Back to Contracts</Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const { endpointCount, version: openapiVersion } = parseOpenApiSpec(contract.openapiSpec);

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-6">
                    <Link href="/contracts" className="text-indigo-400 hover:text-indigo-300 flex items-center gap-2 mb-4">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Contracts
                    </Link>

                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl font-bold gradient-text">{contract.name}</h1>
                                <StatusBadge status={contract.status as ContractStatus} />
                            </div>
                            <p className="text-foreground/60">Version {contract.version}</p>
                        </div>

                        <div className="flex gap-2">
                            {contract.status === ContractStatus.DRAFT && (
                                <Button variant="primary" onClick={handlePublish}>
                                    Publish
                                </Button>
                            )}
                            {contract.status === ContractStatus.ACTIVE && (
                                <Button variant="secondary" onClick={handleDeprecate}>
                                    Deprecate
                                </Button>
                            )}
                            {contract.status === ContractStatus.DEPRECATED && (
                                <Button variant="secondary" onClick={handleRetire}>
                                    Retire
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="glass rounded-lg border border-white/8 overflow-hidden">
                    <div className="flex border-b border-white/8">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'overview'
                                    ? 'text-indigo-400 border-b-2 border-indigo-400'
                                    : 'text-foreground/60 hover:text-foreground'
                                }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('spec')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'spec'
                                    ? 'text-indigo-400 border-b-2 border-indigo-400'
                                    : 'text-foreground/60 hover:text-foreground'
                                }`}
                        >
                            OpenAPI Spec
                        </button>
                        <button
                            onClick={() => setActiveTab('metadata')}
                            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'metadata'
                                    ? 'text-indigo-400 border-b-2 border-indigo-400'
                                    : 'text-foreground/60 hover:text-foreground'
                                }`}
                        >
                            Metadata
                        </button>
                    </div>

                    <div className="p-6">
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-medium text-foreground/60 mb-2">Base Path</h3>
                                    <p className="text-foreground font-mono bg-[rgba(10,10,20,0.6)] px-3 py-2 rounded border border-white/12">
                                        {contract.basePath}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">OpenAPI Version</h3>
                                        <p className="text-foreground">{openapiVersion}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">Endpoints</h3>
                                        <p className="text-foreground">{endpointCount} endpoints</p>
                                    </div>
                                </div>

                                {contract.tags && contract.tags.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">Tags</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {contract.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 text-sm rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-sm font-medium text-foreground/60 mb-2">Created</h3>
                                    <p className="text-foreground">{formatContractDate(contract.createdAt)}</p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-foreground/60 mb-2">Last Updated</h3>
                                    <p className="text-foreground">{formatContractDate(contract.updatedAt)}</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'spec' && (
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-medium text-foreground/60">OpenAPI Specification</h3>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(JSON.stringify(contract.openapiSpec, null, 2));
                                            alert('Copied to clipboard!');
                                        }}
                                        className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                        Copy
                                    </button>
                                </div>
                                <pre className="bg-[rgba(10,10,20,0.8)] border border-white/12 rounded-lg p-4 overflow-x-auto text-sm text-foreground/90 max-h-[600px] overflow-y-auto">
                                    {JSON.stringify(contract.openapiSpec, null, 2)}
                                </pre>
                            </div>
                        )}

                        {activeTab === 'metadata' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-medium text-foreground/60 mb-2">Contract ID</h3>
                                    <p className="text-foreground font-mono text-sm">{contract.id}</p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-foreground/60 mb-2">Organization ID</h3>
                                    <p className="text-foreground font-mono text-sm">{contract.organizationId}</p>
                                </div>

                                {contract.blobStorageUrl && (
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">Blob Storage URL</h3>
                                        <a
                                            href={contract.blobStorageUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-indigo-400 hover:text-indigo-300 text-sm break-all"
                                        >
                                            {contract.blobStorageUrl}
                                        </a>
                                    </div>
                                )}

                                {contract.deprecatedAt && (
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">Deprecated At</h3>
                                        <p className="text-yellow-400">{formatContractDate(contract.deprecatedAt)}</p>
                                    </div>
                                )}

                                {contract.retiredAt && (
                                    <div>
                                        <h3 className="text-sm font-medium text-foreground/60 mb-2">Retired At</h3>
                                        <p className="text-red-400">{formatContractDate(contract.retiredAt)}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
