import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, created, ok, serverError } from "@/lib/utils/api";

export async function GET(req: NextRequest) {
    try {
        const session = await requireRole(["STUDENT", "TEACHER", "ADMIN"]);

        if (session.user.role === "STUDENT") {
            const student = await prisma.student.findUnique({ where: { userId: session.user.id } });
            if (!student) return badRequest("Student profile missing");

            const records = await prisma.attendance.findMany({
                where: { studentId: student.id },
                include: { course: true },
                orderBy: { date: "desc" },
            });
            return ok(records);
        }

        const courseId = req.nextUrl.searchParams.get("courseId") || undefined;
        const records = await prisma.attendance.findMany({
            where: { ...(courseId ? { courseId } : {}) },
            include: { student: { include: { user: true } }, course: true },
            orderBy: { date: "desc" },
        });

        return ok(records);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await requireRole(["TEACHER", "ADMIN"]);
        const body = await req.json();

        if (!body.studentId || !body.courseId || !body.status || !body.date) {
            return badRequest("studentId, courseId, status, date are required");
        }

        const teacher = session.user.role === "TEACHER" ? await prisma.teacher.findUnique({ where: { userId: session.user.id } }) : null;

        const attendance = await prisma.attendance.upsert({
            where: {
                studentId_courseId_date: {
                    studentId: body.studentId,
                    courseId: body.courseId,
                    date: new Date(body.date),
                },
            },
            update: {
                status: body.status,
                markedById: teacher?.id ?? body.markedBy,
            },
            create: {
                studentId: body.studentId,
                courseId: body.courseId,
                date: new Date(body.date),
                status: body.status,
                markedById: teacher?.id ?? body.markedBy,
            },
        });

        return created(attendance);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
