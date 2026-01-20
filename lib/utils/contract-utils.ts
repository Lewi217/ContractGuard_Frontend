import { ContractStatus } from '../types/contract.types';

export function getStatusColor(status: ContractStatus): string {
    const colors = {
        [ContractStatus.DRAFT]: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
        [ContractStatus.ACTIVE]: 'bg-green-500/20 text-green-400 border-green-500/30',
        [ContractStatus.DEPRECATED]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        [ContractStatus.RETIRED]: 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    return colors[status] || colors[ContractStatus.DRAFT];
}

export function getStatusIcon(status: ContractStatus): string {
    const icons = {
        [ContractStatus.DRAFT]: '📝',
        [ContractStatus.ACTIVE]: '✅',
        [ContractStatus.DEPRECATED]: '⚠️',
        [ContractStatus.RETIRED]: '🚫',
    };
    return icons[status] || '📄';
}

export function validateVersion(version: string): boolean {
    const semverRegex = /^\d+\.\d+\.\d+$/;
    return semverRegex.test(version);
}

export function formatContractDate(dateString: string): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

export function getRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return formatContractDate(dateString);
}

export function parseOpenApiSpec(spec: any): { endpointCount: number; version: string } {
    try {
        const paths = spec?.paths || {};
        const endpointCount = Object.keys(paths).length;
        const version = spec?.openapi || spec?.swagger || 'Unknown';
        return { endpointCount, version };
    } catch {
        return { endpointCount: 0, version: 'Unknown' };
    }
}
