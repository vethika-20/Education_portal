import { requireRole } from "@/lib/auth/rbac";
import { prisma } from "@/lib/db/prisma";
import { ok, serverError } from "@/lib/utils/api";

export async function GET() {
    try {
        const session = await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const notifications = await prisma.notification.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: "desc" },
            take: 50,
        });
        return ok(notifications);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
