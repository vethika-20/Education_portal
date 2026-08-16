"use client";

import { signOut } from "next-auth/react";
import { Bell, LogOut } from "lucide-react";

export function TopNavbar({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <header className="mb-6 flex items-end justify-between border-b border-outline-variant/25 pb-5">
            <div>
                <h1 className="text-3xl font-semibold tracking-tight text-on-surface">{title}</h1>
                {subtitle ? <p className="mt-2 text-on-surface-variant">{subtitle}</p> : null}
            </div>

            <div className="flex items-center gap-2">
                <button className="rounded-lg border border-outline-variant/30 bg-surface px-3 py-2 text-on-surface-variant hover:bg-surface-container-high">
                    <Bell className="h-4 w-4" />
                </button>
                <button
                    className="rounded-lg bg-primary px-3 py-2 text-on-primary hover:bg-primary-container"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                >
                    <span className="flex items-center gap-2 text-sm">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </span>
                </button>
            </div>
        </header>
    );
}
