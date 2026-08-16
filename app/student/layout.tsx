import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Role } from "@prisma/client";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardShell role={Role.STUDENT}>
            {children}
        </DashboardShell>
    );
}
