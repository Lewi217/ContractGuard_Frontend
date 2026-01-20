'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DashboardPage() {
    const { user, organization, logout, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user || !organization) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold gradient-text mb-2">
                            Welcome back, {user.fullName}!
                        </h1>
                        <p className="text-foreground/60">
                            {organization.name} • {organization.plan} Plan
                        </p>
                    </div>
                    <Button variant="secondary" onClick={logout}>
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </Button>
                </header>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">User Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm text-foreground/60">Email</p>
                                <p className="font-medium">{user.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-foreground/60">Role</p>
                                <p className="font-medium capitalize">{user.role}</p>
                            </div>
                            <div>
                                <p className="text-sm text-foreground/60">User ID</p>
                                <p className="font-mono text-xs">{user.id}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Organization</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm text-foreground/60">Name</p>
                                <p className="font-medium">{organization.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-foreground/60">Slug</p>
                                <p className="font-medium">{organization.slug}</p>
                            </div>
                            <div>
                                <p className="text-sm text-foreground/60">Plan</p>
                                <p className="font-medium">{organization.plan}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Quick Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm text-foreground/60">Contracts</p>
                                <p className="text-2xl font-bold">0</p>
                            </div>
                            <div>
                                <p className="text-sm text-foreground/60">Validations</p>
                                <p className="text-2xl font-bold">0</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Getting Started</CardTitle>
                        <CardDescription>
                            Your authentication system is working! Next steps:
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <p className="font-medium">Authentication Complete</p>
                                    <p className="text-sm text-foreground/60">Login and registration are fully functional</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div className="flex-1">
                                    <p className="font-medium">Contract Management</p>
                                    <p className="text-sm text-foreground/60 mb-2">Create and manage API contracts</p>
                                    <a
                                        href="/contracts"
                                        className="inline-flex items-center text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                                    >
                                        View Contracts
                                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded-full border-2 border-white/30 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-foreground/60">API Validation</p>
                                    <p className="text-sm text-foreground/40">Validate APIs against contracts</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded-full border-2 border-white/30 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-foreground/60">Breaking Change Detection</p>
                                    <p className="text-sm text-foreground/40">Detect and prevent breaking changes</p>
                                </div>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
