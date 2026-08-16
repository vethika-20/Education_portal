import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Role } from "@prisma/client";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardShell role={Role.TEACHER}>
            {children}
        </DashboardShell>
    );
}
