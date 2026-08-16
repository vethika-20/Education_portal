import { requireRole } from "@/lib/auth/rbac";
import { generateStudyPlan } from "@/lib/ai/ai.study-plan";
import { prisma } from "@/lib/db/prisma";
import { ok, serverError } from "@/lib/utils/api";
import { buildStudentAIContext } from "@/server/services/context-builder.service";

export async function POST() {
    try {
        const session = await requireRole(["STUDENT"]);
        const student = await prisma.student.findUnique({ where: { userId: session.user.id } });
        if (!student) throw new Error("Student profile missing");

        const context = await buildStudentAIContext(session.user.id);
        const result = await generateStudyPlan(context);

        await prisma.studyPlan.createMany({
            data: result.plan.map((item) => ({
                studentId: student.id,
                planDate: new Date(item.date),
                subject: item.subject,
                topic: item.topic,
                durationMinutes: item.durationMinutes,
                priority: item.priority,
                task: item.task,
            })),
        });

        return ok(result);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
