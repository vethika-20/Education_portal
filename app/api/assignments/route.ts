import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, created, ok, serverError } from "@/lib/utils/api";

export async function GET() {
    try {
        const session = await requireRole(["STUDENT", "TEACHER", "ADMIN"]);

        if (session.user.role === "STUDENT") {
            const student = await prisma.student.findUnique({ where: { userId: session.user.id } });
            if (!student) return badRequest("Student profile missing");

            const assignments = await prisma.assignmentSubmission.findMany({
                where: { studentId: student.id },
                include: { assignment: { include: { course: true } } },
            });
            return ok(assignments);
        }

        const teacher = session.user.role === "TEACHER" ? await prisma.teacher.findUnique({ where: { userId: session.user.id } }) : null;

        const assignments = await prisma.assignment.findMany({
            where: session.user.role === "TEACHER" ? { teacherId: teacher?.id } : undefined,
            include: { course: true, submissions: true },
            orderBy: { dueDate: "asc" },
        });
        return ok(assignments);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await requireRole(["TEACHER", "ADMIN"]);
        const body = await req.json();
        const teacher = session.user.role === "TEACHER" ? await prisma.teacher.findUnique({ where: { userId: session.user.id } }) : null;

        if (!body.courseId || !body.title || !body.dueDate) {
            return badRequest("courseId, title and dueDate are required");
        }

        const assignment = await prisma.assignment.create({
            data: {
                courseId: body.courseId,
                teacherId: teacher?.id ?? body.teacherId,
                title: body.title,
                description: body.description ?? "",
                instructions: body.instructions ?? "",
                dueDate: new Date(body.dueDate),
                maxMarks: Number(body.maxMarks ?? 100),
                attachmentUrl: body.attachmentUrl,
            },
        });

        return created(assignment);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
