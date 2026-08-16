import { NextRequest } from "next/server";
import { requireRole } from "@/lib/auth/rbac";
import { prisma } from "@/lib/db/prisma";
import { ok, serverError } from "@/lib/utils/api";

export async function PUT(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const { id } = await params;

        const item = await prisma.notification.update({
            where: { id, userId: session.user.id },
            data: { isRead: true },
        });

        return ok(item);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
