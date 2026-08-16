"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

type Props = {
    children: React.ReactNode;
};

export function Providers({ children }: Props) {
    return (
        <SessionProvider>
            {children}
            <Toaster richColors position="top-right" />
        </SessionProvider>
    );
}
