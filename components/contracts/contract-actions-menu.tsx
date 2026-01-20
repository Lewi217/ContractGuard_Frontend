'use client';

import React, { useState } from 'react';
import { ContractResponse, ContractStatus } from '@/lib/types/contract.types';
import { contractApi } from '@/lib/api/contract-api';
import { Alert } from '@/components/ui/alert';

interface ContractActionsMenuProps {
    contract: ContractResponse;
    onUpdate?: () => void;
}

export function ContractActionsMenu({ contract, onUpdate }: ContractActionsMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePublish = async () => {
        try {
            setIsLoading(true);
            await contractApi.publishContract(contract.id);
            onUpdate?.();
            setIsOpen(false);
        } catch (err: any) {
            setError(err.message || 'Failed to publish contract');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeprecate = async () => {
        try {
            setIsLoading(true);
            await contractApi.deprecateContract(contract.id);
            onUpdate?.();
            setIsOpen(false);
        } catch (err: any) {
            setError(err.message || 'Failed to deprecate contract');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRetire = async () => {
        try {
            setIsLoading(true);
            await contractApi.retireContract(contract.id);
            onUpdate?.();
            setIsOpen(false);
        } catch (err: any) {
            setError(err.message || 'Failed to retire contract');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            setIsLoading(true);
            await contractApi.deleteContract(contract.id);
            onUpdate?.();
            setShowDeleteConfirm(false);
        } catch (err: any) {
            setError(err.message || 'Failed to delete contract');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1 rounded hover:bg-white/10 transition-colors"
                disabled={isLoading}
            >
                <svg className="w-5 h-5 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 top-8 z-20 w-48 glass rounded-lg border border-white/10 shadow-xl py-1">
                        {contract.status === ContractStatus.DRAFT && (
                            <button
                                onClick={handlePublish}
                                className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
                            >
                                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Publish
                            </button>
                        )}

                        {contract.status === ContractStatus.ACTIVE && (
                            <button
                                onClick={handleDeprecate}
                                className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
                            >
                                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                Deprecate
                            </button>
                        )}

                        {contract.status === ContractStatus.DEPRECATED && (
                            <button
                                onClick={handleRetire}
                                className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
                            >
                                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                                </svg>
                                Retire
                            </button>
                        )}

                        <hr className="my-1 border-white/10" />

                        <button
                            onClick={() => {
                                setShowDeleteConfirm(true);
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                        </button>
                    </div>
                </>
            )}

            {showDeleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="glass rounded-lg p-6 max-w-md w-full mx-4 border border-white/10">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Delete Contract</h3>
                        <p className="text-sm text-foreground/70 mb-4">
                            Are you sure you want to delete <strong>{contract.name}</strong>? This action cannot be undone.
                        </p>
                        {error && (
                            <Alert variant="error" className="mb-4">
                                {error}
                            </Alert>
                        )}
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="px-4 py-2 rounded-lg border border-white/20 text-foreground hover:bg-white/10 transition-colors"
                                disabled={isLoading}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors disabled:opacity-50"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
