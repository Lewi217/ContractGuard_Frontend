'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ContractResponse, ContractStatus } from '@/lib/types/contract.types';
import { StatusBadge } from './status-badge';
import { getRelativeTime, parseOpenApiSpec } from '@/lib/utils/contract-utils';
import { ContractActionsMenu } from './contract-actions-menu';

interface ContractCardProps {
    contract: ContractResponse;
    onUpdate?: () => void;
}

export function ContractCard({ contract, onUpdate }: ContractCardProps) {
    const { endpointCount } = parseOpenApiSpec(contract.openapiSpec);

    return (
        <div className="glass rounded-lg p-5 hover:bg-[rgba(20,20,25,0.8)] transition-all duration-200 group">
            <div className="flex items-start justify-between mb-3">
                <Link href={`/contracts/${contract.id}`} className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-indigo-400 transition-colors">
                        {contract.name}
                    </h3>
                    <p className="text-sm text-foreground/60 mt-0.5">v{contract.version}</p>
                </Link>
                <div className="flex items-center gap-2">
                    <StatusBadge status={contract.status as ContractStatus} />
                    <ContractActionsMenu contract={contract} onUpdate={onUpdate} />
                </div>
            </div>

            <p className="text-sm text-foreground/70 mb-3 line-clamp-2">
                {contract.basePath}
            </p>

            <div className="flex items-center gap-3 text-xs text-foreground/50 mb-3">
                <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {getRelativeTime(contract.createdAt)}
                </span>
                <span>•</span>
                <span>{endpointCount} endpoints</span>
            </div>

            {contract.tags && contract.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {contract.tags.slice(0, 3).map((tag, index) => (
                        <span
                            key={index}
                            className="px-2 py-0.5 text-xs rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                        >
                            {tag}
                        </span>
                    ))}
                    {contract.tags.length > 3 && (
                        <span className="px-2 py-0.5 text-xs text-foreground/50">
                            +{contract.tags.length - 3} more
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
