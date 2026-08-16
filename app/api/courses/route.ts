import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, created, ok, serverError } from "@/lib/utils/api";

export async function GET(req: NextRequest) {
    try {
        await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const search = req.nextUrl.searchParams.get("search") || "";
        const semester = req.nextUrl.searchParams.get("semester");

        const courses = await prisma.course.findMany({
            where: {
                name: { contains: search, mode: "insensitive" },
                ...(semester ? { semester: Number(semester) } : {}),
            },
            include: {
                teacher: { include: { user: true } },
                department: true,
                _count: { select: { enrollments: true } },
            },
            orderBy: { code: "asc" },
        });

        return ok(courses);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await requireRole(["TEACHER", "ADMIN"]);
        const body = await req.json();

        const { code, name, description, credits, semester, departmentId, teacherId } = body;
        if (!code || !name || !departmentId || !teacherId) return badRequest("Missing required fields");

        const course = await prisma.course.create({
            data: {
                code,
                name,
                description: description ?? "",
                credits: Number(credits ?? 3),
                semester: Number(semester ?? 1),
                departmentId,
                teacherId: session.user.role === "TEACHER" ? (await prisma.teacher.findUnique({ where: { userId: session.user.id } }))?.id ?? teacherId : teacherId,
            },
        });

        return created(course);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
