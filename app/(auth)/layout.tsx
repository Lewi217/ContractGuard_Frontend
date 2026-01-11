export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="mb-8 text-center animate-fade-in">
                    <h1 className="text-4xl font-bold gradient-text mb-2">
                        ContractGuard
                    </h1>
                    <p className="text-foreground/60">
                        API Contract Management Platform
                    </p>
                </div>
                {children}
            </div>
        </div>
    );
}
