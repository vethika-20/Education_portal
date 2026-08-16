import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError } from "@/lib/utils/api";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["TEACHER", "ADMIN"]);
        const body = await req.json();
        const { id } = await params;

        const attendance = await prisma.attendance.update({
            where: { id },
            data: {
                status: body.status,
            },
        });

        return ok(attendance);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
