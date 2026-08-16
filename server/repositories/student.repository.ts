import { prisma } from "@/lib/db/prisma";

export async function getStudentByUserId(userId: string) {
    return prisma.student.findUnique({
        where: { userId },
        include: {
            user: true,
            enrollments: { include: { course: true } },
            submissions: { include: { assignment: true } },
            attendanceRecords: { include: { course: true }, orderBy: { date: "desc" }, take: 120 },
            examResults: { include: { exam: { include: { course: true } } } },
            academicRecords: { orderBy: { createdAt: "desc" }, take: 4 },
            studyPlans: { orderBy: { planDate: "asc" }, take: 14 },
        },
    });
}

export async function getStudentAssignments(studentId: string) {
    return prisma.assignmentSubmission.findMany({
        where: { studentId },
        include: { assignment: { include: { course: true } } },
        orderBy: { createdAt: "desc" },
    });
}

export async function getStudentInsights(userId: string) {
    return prisma.aIInsight.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 10,
    });
}

export async function getStudentRecommendations(userId: string) {
    return prisma.aIRecommendation.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 10,
    });
}

export async function getStudentRisk(userId: string) {
    return prisma.academicRisk.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
}
