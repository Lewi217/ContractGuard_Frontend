'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { contractApi } from '@/lib/api/contract-api';
import { CreateContractRequest } from '@/lib/types/contract.types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { validateVersion } from '@/lib/utils/contract-utils';

interface CreateContractModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export function CreateContractModal({ isOpen, onClose, onSuccess }: CreateContractModalProps) {
    const { organization } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        version: '',
        basePath: '',
        openapiUrl: '',
        description: '',
        tags: '',
    });
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const errors: Record<string, string> = {};

        if (!formData.name.trim()) {
            errors.name = 'Contract name is required';
        }

        if (!formData.version.trim()) {
            errors.version = 'Version is required';
        } else if (!validateVersion(formData.version)) {
            errors.version = 'Version must follow semantic versioning (e.g., 1.0.0)';
        }

        if (!formData.basePath.trim()) {
            errors.basePath = 'Base path is required';
        } else if (!formData.basePath.startsWith('/')) {
            errors.basePath = 'Base path must start with /';
        }

        if (!formData.openapiUrl.trim()) {
            errors.openapiUrl = 'OpenAPI URL is required';
        } else {
            try {
                new URL(formData.openapiUrl);
            } catch {
                errors.openapiUrl = 'Please enter a valid URL';
            }
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!validateForm() || !organization) {
            return;
        }

        try {
            setIsLoading(true);
            const tags = formData.tags
                .split(',')
                .map(t => t.trim())
                .filter(t => t.length > 0);

            const request: CreateContractRequest = {
                name: formData.name.trim(),
                version: formData.version.trim(),
                organizationId: organization.id,
                basePath: formData.basePath.trim(),
                openapiUrl: formData.openapiUrl.trim(),
                description: formData.description.trim() || undefined,
                tags: tags.length > 0 ? tags : undefined,
            };

            await contractApi.createContract(request);
            onSuccess();
            onClose();
            resetForm();
        } catch (err: any) {
            setError(err.message || 'Failed to create contract');
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            version: '',
            basePath: '',
            openapiUrl: '',
            description: '',
            tags: '',
        });
        setFormErrors({});
        setError(null);
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }));
        }
        if (error) {
            setError(null);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="glass rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto border border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">Create New Contract</h2>
                    <button
                        onClick={onClose}
                        className="p-1 rounded hover:bg-white/10 transition-colors"
                    >
                        <svg className="w-6 h-6 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <Alert variant="error">
                            {error}
                        </Alert>
                    )}

                    <Input
                        label="Contract Name"
                        placeholder="User Management API"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        error={formErrors.name}
                        disabled={isLoading}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Version"
                            placeholder="1.0.0"
                            value={formData.version}
                            onChange={(e) => handleChange('version', e.target.value)}
                            error={formErrors.version}
                            disabled={isLoading}
                        />

                        <Input
                            label="Base Path"
                            placeholder="/api/v1/users"
                            value={formData.basePath}
                            onChange={(e) => handleChange('basePath', e.target.value)}
                            error={formErrors.basePath}
                            disabled={isLoading}
                        />
                    </div>

                    <Input
                        label="OpenAPI Spec URL"
                        placeholder="https://api.example.com/openapi.json"
                        value={formData.openapiUrl}
                        onChange={(e) => handleChange('openapiUrl', e.target.value)}
                        error={formErrors.openapiUrl}
                        disabled={isLoading}
                    />

                    <div>
                        <label className="block text-sm font-medium text-foreground/80 mb-1.5">
                            Description (Optional)
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            placeholder="Describe what this API contract covers..."
                            className="w-full rounded-lg border bg-[rgba(10,10,20,0.6)] border-white/12 px-4 py-2.5 text-foreground transition-all duration-200 focus:bg-[rgba(15,15,25,0.8)] focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 placeholder:text-foreground/30 disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                            disabled={isLoading}
                        />
                    </div>

                    <Input
                        label="Tags (Optional)"
                        placeholder="authentication, users, admin (comma-separated)"
                        value={formData.tags}
                        onChange={(e) => handleChange('tags', e.target.value)}
                        disabled={isLoading}
                    />

                    <div className="flex gap-3 justify-end pt-4">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            isLoading={isLoading}
                        >
                            Create Contract
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
