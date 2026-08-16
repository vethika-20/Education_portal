import { prisma } from "@/lib/db/prisma";

export async function getTeacherByUserId(userId: string) {
    return prisma.teacher.findUnique({
        where: { userId },
        include: {
            user: true,
            courses: {
                include: {
                    enrollments: { include: { student: { include: { user: true } } } },
                    assignments: { include: { submissions: true } },
                    attendance: true,
                    exams: { include: { results: true } },
                },
            },
        },
    });
}
