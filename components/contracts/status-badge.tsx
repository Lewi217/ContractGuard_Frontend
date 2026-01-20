import React from 'react';
import { ContractStatus } from '@/lib/types/contract.types';
import { getStatusColor } from '@/lib/utils/contract-utils';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
    status: ContractStatus;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                getStatusColor(status),
                className
            )}
        >
            {status}
        </span>
    );
}
