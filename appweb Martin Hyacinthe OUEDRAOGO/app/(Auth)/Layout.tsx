// app/(auth)/layout.tsx
import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr">
            <body>
                {/* Pas de Navbar ni Footer ici */}
                <main>{children}</main>
            </body>
        </html>
    );
}