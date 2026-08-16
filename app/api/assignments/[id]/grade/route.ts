import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, ok, serverError } from "@/lib/utils/api";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["TEACHER", "ADMIN"]);
        const { id: assignmentId } = await params;
        const body = await req.json();

        if (!body.studentId || body.marks === undefined) {
            return badRequest("studentId and marks are required");
        }

        const graded = await prisma.assignmentSubmission.update({
            where: {
                assignmentId_studentId: {
                    assignmentId,
                    studentId: body.studentId,
                },
            },
            data: {
                marks: Number(body.marks),
                feedback: body.feedback ?? "",
                status: "GRADED",
            },
        });

        return ok(graded);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
