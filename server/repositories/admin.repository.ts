import { prisma } from "@/lib/db/prisma";

export async function getAdminOverview() {
    const [students, teachers, courses, risks, records] = await Promise.all([
        prisma.student.count(),
        prisma.teacher.count(),
        prisma.course.count(),
        prisma.academicRisk.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
        prisma.academicRecord.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
    ]);

    return { students, teachers, courses, risks, records };
}
