import React, { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'error' | 'success' | 'warning' | 'info';
}

const Alert = forwardRef<HTMLDivElement, AlertProps>(
    ({ className, variant = 'info', children, ...props }, ref) => {
        const variants = {
            error: 'bg-red-500/10 border-red-500/50 text-red-500',
            success: 'bg-green-500/10 border-green-500/50 text-green-500',
            warning: 'bg-yellow-500/10 border-yellow-500/50 text-yellow-500',
            info: 'bg-blue-500/10 border-blue-500/50 text-blue-500',
        };

        const icons = {
            error: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            success: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            warning: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            ),
            info: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        };

        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-lg border px-4 py-3 text-sm flex items-start gap-3',
                    variants[variant],
                    className
                )}
                {...props}
            >
                <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
                <div className="flex-1">{children}</div>
            </div>
        );
    }
);

Alert.displayName = 'Alert';

export { Alert };
