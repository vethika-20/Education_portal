import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError } from "@/lib/utils/api";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const { id } = await params;

        const assignment = await prisma.assignment.findUnique({
            where: { id },
            include: {
                course: true,
                teacher: { include: { user: true } },
                submissions: { include: { student: { include: { user: true } } } },
            },
        });

        return ok(assignment);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
