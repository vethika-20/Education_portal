import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, created, serverError } from "@/lib/utils/api";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["TEACHER", "ADMIN"]);
        const { id: examId } = await params;
        const body = await req.json();

        if (!body.studentId || body.marks === undefined) {
            return badRequest("studentId and marks are required");
        }

        const marks = Number(body.marks);
        const percentage = Number((((marks / Number(body.totalMarks ?? 100)) * 100)).toFixed(2));
        const grade = percentage >= 85 ? "A" : percentage >= 70 ? "B" : percentage >= 55 ? "C" : "D";

        const result = await prisma.examResult.upsert({
            where: {
                examId_studentId: {
                    examId,
                    studentId: body.studentId,
                },
            },
            update: {
                marks,
                percentage,
                grade,
            },
            create: {
                examId,
                studentId: body.studentId,
                marks,
                percentage,
                grade,
            },
        });

        return created(result);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
