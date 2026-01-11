'use client';

import { useState, FormEvent, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { slugify } from '@/lib/utils';

export default function RegisterPage() {
    const { register, error, clearError, isLoading } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        organizationName: '',
        organizationSlug: '',
    });
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (formData.organizationName && !formData.organizationSlug) {
            setFormData(prev => ({
                ...prev,
                organizationSlug: slugify(formData.organizationName),
            }));
        }
    }, [formData.organizationName, formData.organizationSlug]);

    const validateForm = () => {
        const errors: Record<string, string> = {};

        if (!formData.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Email is invalid';
        }

        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.fullName) {
            errors.fullName = 'Full name is required';
        }

        if (!formData.organizationName) {
            errors.organizationName = 'Organization name is required';
        }

        if (!formData.organizationSlug) {
            errors.organizationSlug = 'Organization slug is required';
        } else if (formData.organizationSlug.length < 3 || formData.organizationSlug.length > 50) {
            errors.organizationSlug = 'Slug must be between 3 and 50 characters';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        clearError();

        if (!validateForm()) {
            return;
        }

        try {
            await register({
                email: formData.email,
                password: formData.password,
                fullName: formData.fullName,
                organizationName: formData.organizationName,
                organizationSlug: formData.organizationSlug,
            });
        } catch (err) {
            console.error('Registration failed:', err);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }));
        }
        if (error) {
            clearError();
        }
    };

    const passwordStrength = (password: string): { strength: number; label: string; color: string } => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength <= 2) return { strength, label: 'Weak', color: 'bg-red-500' };
        if (strength <= 3) return { strength, label: 'Fair', color: 'bg-yellow-500' };
        if (strength <= 4) return { strength, label: 'Good', color: 'bg-green-500' };
        return { strength, label: 'Strong', color: 'bg-green-600' };
    };

    const pwdStrength = passwordStrength(formData.password);

    return (
        <Card className="animate-slide-up">
            <CardHeader>
                <CardTitle>Create an account</CardTitle>
                <CardDescription>Get started with ContractGuard</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <Alert variant="error">
                            {error}
                        </Alert>
                    )}

                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        error={formErrors.fullName}
                        disabled={isLoading}
                        icon={
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        }
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        error={formErrors.email}
                        disabled={isLoading}
                        icon={
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                            </svg>
                        }
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        error={formErrors.password}
                        disabled={isLoading}
                        icon={
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        }
                    />

                    {formData.password && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-foreground/60">
                                <span>Password strength</span>
                                <span>{pwdStrength.label}</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${pwdStrength.color} transition-all duration-300`}
                                    style={{ width: `${(pwdStrength.strength / 5) * 100}%` }}
                                />
                            </div>
                        </div>
                    )}

                    <Input
                        label="Confirm Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => handleChange('confirmPassword', e.target.value)}
                        error={formErrors.confirmPassword}
                        disabled={isLoading}
                    />

                    <div className="border-t border-white/10 pt-4 mt-4">
                        <p className="text-sm text-foreground/60 mb-4">Organization Details</p>

                        <div className="space-y-4">
                            <Input
                                label="Organization Name"
                                type="text"
                                placeholder="Acme Corporation"
                                value={formData.organizationName}
                                onChange={(e) => handleChange('organizationName', e.target.value)}
                                error={formErrors.organizationName}
                                disabled={isLoading}
                                icon={
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                }
                            />

                            <Input
                                label="Organization Slug"
                                type="text"
                                placeholder="acme-corp"
                                value={formData.organizationSlug}
                                onChange={(e) => handleChange('organizationSlug', slugify(e.target.value))}
                                error={formErrors.organizationSlug}
                                disabled={isLoading}
                            />
                            <p className="text-xs text-foreground/50">
                                This will be used in URLs and API endpoints
                            </p>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full mt-6"
                        isLoading={isLoading}
                    >
                        Create Account
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="justify-center">
                <p className="text-sm text-foreground/60">
                    Already have an account?{' '}
                    <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                        Sign in
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}
