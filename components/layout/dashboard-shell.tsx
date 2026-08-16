import { Role } from "@prisma/client";
import { Sidebar } from "@/components/layout/sidebar";
import { AIChatModal } from "@/components/ai/ai-chat";

export function DashboardShell({ role, children }: { role: Role; children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background">
            <Sidebar role={role} />
            <main className="p-4 md:ml-64 md:p-10">{children}</main>
            <AIChatModal />
        </div>
    );
}
