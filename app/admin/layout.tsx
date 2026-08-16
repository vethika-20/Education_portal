import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Role } from "@prisma/client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardShell role={Role.ADMIN}>
            {children}
        </DashboardShell>
    );
}
