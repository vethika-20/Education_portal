import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, created, ok, serverError } from "@/lib/utils/api";

export async function GET() {
    try {
        await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const exams = await prisma.exam.findMany({
            include: { course: true, results: true },
            orderBy: { date: "asc" },
        });
        return ok(exams);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await requireRole(["TEACHER", "ADMIN"]);
        const body = await req.json();

        if (!body.courseId || !body.title || !body.date) {
            return badRequest("courseId, title and date are required");
        }

        const teacher = session.user.role === "TEACHER" ? await prisma.teacher.findUnique({ where: { userId: session.user.id } }) : null;

        const exam = await prisma.exam.create({
            data: {
                courseId: body.courseId,
                teacherId: teacher?.id ?? body.teacherId,
                title: body.title,
                date: new Date(body.date),
                startTime: body.startTime ?? "10:00",
                endTime: body.endTime ?? "12:00",
                room: body.room ?? "TBD",
                totalMarks: Number(body.totalMarks ?? 100),
            },
        });

        return created(exam);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
