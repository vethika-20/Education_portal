import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, ok, serverError } from "@/lib/utils/api";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["STUDENT", "TEACHER", "ADMIN"]);
        const { id } = await params;
        const course = await prisma.course.findUnique({
            where: { id },
            include: {
                teacher: { include: { user: true } },
                assignments: true,
                materials: true,
                exams: true,
                enrollments: { include: { student: { include: { user: true } } } },
            },
        });
        return ok(course);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["TEACHER", "ADMIN"]);
        const { id } = await params;
        const body = await req.json();

        const course = await prisma.course.update({
            where: { id },
            data: {
                name: body.name,
                description: body.description,
                credits: body.credits ? Number(body.credits) : undefined,
                semester: body.semester ? Number(body.semester) : undefined,
            },
        });

        return ok(course);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireRole(["ADMIN"]);
        const { id } = await params;
        await prisma.course.delete({ where: { id } });
        return ok({ id });
    } catch (error) {
        return badRequest(error instanceof Error ? error.message : "Unable to delete course");
    }
}
